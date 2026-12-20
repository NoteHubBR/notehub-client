import { expect, test } from '@e2e/fixtures/auth';
import { NewNotePage, NotePage } from '@e2e/pages';
import { randomUUID } from 'crypto';
import { seedNotes, seedUsers } from '@e2e/fixtures/seeds';
import type { Page } from '@playwright/test';

const { username } = seedUsers.usera;

const stubDocumentPictureInPicture = () => {
    Object.defineProperty(window, 'documentPictureInPicture', {
        configurable: true,
        value: {
            requestWindow: async ({ width, height }: { width: number; height: number }) => {
                const win = window.open('', '_blank', `popup,width=${width},height=${height}`);
                if (!win) throw new Error('Popup blocked');
                return win;
            },
        },
    })
}

test.describe('Note page - hotkeys', () => {

    let notePage: NotePage;
    let popup: Page | undefined;
    let createdNote: string | null;

    test.beforeEach(async ({ authenticatedPage: page }) => {
        popup = undefined;
        createdNote = null;
        notePage = new NotePage(page);
        await notePage.goto(username, seedNotes.notea.name);
    })

    test.afterEach(async ({ authenticatedPage: page }) => {
        if (popup && !popup.isClosed()) await popup.close();
        if (await notePage.passphraseDialog.isVisible().catch(() => false)) {
            await notePage.pressShortcut('Escape');
            await expect(notePage.passphraseDialog).toBeHidden();
        }
        if (createdNote) {
            await page.goto(`/${username}/${createdNote}`);
            if (await notePage.form.isVisible().catch(() => false)) {
                await notePage.deleteAndConfirm(username);
            }
        }
    })

    test('should enter and exit editing with the Mod+E and Mod+Q shortcuts', async () => {
        await notePage.pressShortcut('Control+e');
        await expect(notePage.markdownEditor).toBeVisible();
        await notePage.pressShortcut('Control+q');
        await expect(notePage.markdownEditor).toBeHidden();
    })

    test('should open the decryption dialog with the Shift+D shortcut', async () => {
        await notePage.goto(username, seedNotes.encrypted.name);
        await notePage.pressShortcut('Shift+d');
        await expect(notePage.passphraseDialog).toBeVisible();
        await notePage.pressShortcut('Escape');
        await expect(notePage.passphraseDialog).toBeHidden();
    })

    test('should scroll the note into view with the Shift+C shortcut', async () => {
        const top = () => notePage.form.evaluate(element => element.getBoundingClientRect().top);
        await notePage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await expect.poll(top).toBeLessThan(0);
        const before = await top();
        await notePage.pressShortcut('Shift+c');
        await expect.poll(top).toBeGreaterThan(before + 100);
    })

    test('should move the note to a floating window with the Shift+X shortcut', async ({ authenticatedPage: page }) => {
        await page.addInitScript(stubDocumentPictureInPicture);
        await notePage.goto(username, seedNotes.notea.name);

        const [floatingPage] = await Promise.all([
            page.waitForEvent('popup'),
            notePage.pressShortcut('Shift+x'),
        ]);
        popup = floatingPage;

        await expect(new NotePage(floatingPage).form).toBeVisible();
        await expect(notePage.pipFallback).toBeVisible();
    })

    test('should delete the note and return to the notes route with Mod+Shift+D', async ({ authenticatedPage: page }) => {
        const name = `e2e-${randomUUID()}`;
        createdNote = name;

        const newNotePage = new NewNotePage(page);
        await newNotePage.goto();
        await newNotePage.fill(name);
        await newNotePage.submit();
        await newNotePage.expectCreated(username, name);

        notePage = new NotePage(page);
        await page.getByRole('button', { name: 'Menu', exact: true }).click();
        await expect(page.getByRole('menuitem', { name: 'Apagar', exact: true })).toBeVisible();
        // Ctrl+Shift+D is reserved by Chrome, so dispatch the equivalent key event to the app document.
        await page.evaluate(() => document.dispatchEvent(new KeyboardEvent('keydown', {
            key: 'd',
            code: 'KeyD',
            ctrlKey: true,
            shiftKey: true,
            bubbles: true,
            cancelable: true,
        })));
        await expect(page).toHaveURL(new RegExp(`/${username}/notes$`));
        createdNote = null;
    })

})