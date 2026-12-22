import { Locator } from '@playwright/test';
import { seedUsers } from '@e2e/fixtures/seeds';
import { Sidebar } from '@e2e/components';
import { test, expect } from '@e2e/fixtures/auth';

test.describe('Sidebar', () => {

    let sidebar: Sidebar;

    test.beforeAll(async ({ authenticatedPage }) => {
        sidebar = new Sidebar(authenticatedPage);
        await sidebar.root.isVisible();
    })

    const testLink = async (locator: Locator, path?: string) => {
        const state = await sidebar.root.getAttribute('data-state');
        const minimized = state === 'minimized';
        const pathname = path
            ? `/${seedUsers.usera.username}/${path}`
            : `/${seedUsers.usera.username}`;
        if (minimized) await sidebar.navbar.click(sidebar.navbar.sidebarButton);
        await sidebar.click(locator);
        await sidebar.verifyAriaCurrent(locator);
        await sidebar.verifyPathname(pathname);
    }

    test.describe('visibility', () => {

        test('should toggle the sidebar with the Mod+B shortcut', async () => {
            const initialState = await sidebar.root.getAttribute('data-state');
            await sidebar.page.keyboard.press('Control+b');
            await expect(sidebar.root).toHaveAttribute(
                'data-state',
                initialState === 'minimized' ? 'maximized' : 'minimized',
            );
            await sidebar.page.keyboard.press('Control+b');
            await expect(sidebar.root).toHaveAttribute('data-state', initialState!);
        })

        test('should open the sidebar', async () => {
            await sidebar.navbar.click(sidebar.navbar.sidebarButton);
            await expect(sidebar.root).toHaveAttribute('data-state', 'maximized');
        })

        test('should close the sidebar', async () => {
            await sidebar.navbar.click(sidebar.navbar.sidebarButton);
            await expect(sidebar.root).toHaveAttribute('data-state', 'minimized');
        })

    })

    test.describe('navigation', () => {

        test('should navigate to the user profile', async () => {
            await testLink(sidebar.profile);
        })

        test('should navigate to the user notes', async () => {
            await testLink(sidebar.notes, 'notes');
        })

        test('should navigate to the user flames', async () => {
            await testLink(sidebar.flames, 'flames');
        })

        test('should navigate to the following page', async () => {
            await testLink(sidebar.following, 'following');
        })

        test('should navigate to note creation', async () => {
            await sidebar.click(sidebar.new);
            await sidebar.verifyAriaCurrent(sidebar.new);
            await sidebar.verifyPathname('/new');
        })

        test('should navigate to a followed user profile', async () => {
            const user = sidebar.followingItems.first();

            await sidebar.click(user);
            await sidebar.verifyAriaCurrent(user);
            await sidebar.verifyPathname('/userb');
        })

    })

    test.describe('filtering', () => {

        test('should filter notes by query', async () => {
            await sidebar.fillFilter('notea');
            await sidebar.click(sidebar.notesItems.first());
            await sidebar.verifyAriaCurrent(sidebar.notesItems.first());
        })

        test('should blur hidden note names in the sidebar', async () => {
            if (await sidebar.root.getAttribute('data-state') === 'minimized') {
                await sidebar.navbar.sidebarButton.click();
                await expect(sidebar.root).toHaveAttribute('data-state', 'maximized');
            }
            await sidebar.navigateTo('Você');
            await expect(sidebar.filter).toBeVisible();
            await sidebar.fillFilter('hnote');
            const hiddenNote = sidebar.notesList.getByRole('link').filter({ hasText: 'hnote' });
            await expect(hiddenNote.locator('span').last()).toHaveClass(/\bblur\b/);
            await sidebar.fillFilter('');
        })

    })

})