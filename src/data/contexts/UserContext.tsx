'use client';

import { createContext, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createProgress, createServices } from '@/services';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Token, User, Cookies, shouldUseUserContext } from "@/core";
import { useDrafts, useFlames, useFollowing, useHistory, useIdentities, useLoading, useNotes, useProgress, useStore, useSubscriptions, useTags } from "../hooks";
import { usePathname } from "next/navigation";

export interface UserContextProps {
    isMounted: boolean;
    token: Token | null;
    user: User | null;
    setUser: (token: Token, user: User) => void;
    updateToken: (token: Token) => void;
    updateUser: (user: Partial<User>) => void;
    clearUser: (options?: { skipLogout?: boolean }) => void;
}

const UserContext = createContext<UserContextProps>({} as UserContextProps);

export const UserProvider = (props: any) => {

    const { setIsLoaded } = useLoading();
    const { setOnProgress } = useProgress();
    const { isStoreReady, store, setStore, setActions, updateActions } = useStore();
    const { isDraftsReady, updateDrafts } = useDrafts();
    const { clearIdentities, setIdentities } = useIdentities();
    const { clearHistory, setHistory } = useHistory();
    const { clearFollowing, setFollowing } = useFollowing();
    const { clearNotes, setNotes, updateNotesUser } = useNotes();
    const { clearFlames, setFlames } = useFlames();
    const { clearTags, setTags } = useTags();
    const { clearSubscriptions, setSubscriptions } = useSubscriptions();
    const pathname = usePathname();

    const fetchingUserRef = useRef<Promise<void> | null>(null);
    const fetchingUserDataRef = useRef<{ id: string; promise: Promise<void> } | null>(null);
    const [queryClient] = useState(() => new QueryClient());
    const [state, setState] = useState({
        isMounted: false,
        token: null as Token | null,
        user: null as User | null,
    })

    const setUser = useCallback((token: Token | null, user: User | null): void => {
        const username = user?.username ?? 'Guest';
        setActions({
            isCookieConsentGiven: store.actions[username]?.isCookieConsentGiven ?? false,
            isMenuOpen: store.actions[username]?.isMenuOpen ?? false,
            searches: store.actions[username]?.searches ?? []
        }, username)
        return setState(prev => ({ ...prev, token: token, user: user }));
    }, [store.actions, setActions])

    const updateToken = useCallback((token: Token) => {
        return setState((prev) => ({
            ...prev,
            token: token
        }))
    }, [])

    const {
        tokenService: { refreshUser },
        authService: { logoutUser },
        userService: { getUserIdentities, getUserDisplayNameHistory, getUserSubscriptions, searchUserFollowing },
        noteService: { getUserNotes, findUserTags },
        flameService: { getUserFlames },
    } = createServices(
        store.device,
        state.token ? state.token.access_token : null,
        updateToken
    )

    const withProgress = useMemo(() => createProgress(setOnProgress), [setOnProgress])

    const updateUser = useCallback((user: Partial<User>) => {
        if (state.user) {
            const { avatar, banner, profile_private, username, display_name, message, sponsor } = user;
            if (username) {
                updateActions(state.user.username, username);
                updateDrafts(state.user.username, username);
            }
            setState((prev) => {
                if (prev.user) return ({
                    ...prev,
                    user: {
                        ...prev.user,
                        avatar: avatar !== undefined ? avatar : prev.user.avatar,
                        banner: banner !== undefined ? banner : prev.user.banner,
                        profile_private: profile_private ?? prev.user.profile_private,
                        username: username ?? prev.user.username,
                        display_name: display_name ?? prev.user.display_name,
                        message: message ?? prev.user.message,
                        sponsor: sponsor ?? prev.user.sponsor,
                    } as User
                })
                return prev;
            })
            return updateNotesUser(user);
        }
    }, [state.user, updateActions, updateDrafts])

    const clearUser = useCallback(async ({ skipLogout }: { skipLogout?: boolean } = {}) => {
        if (!skipLogout) await withProgress(() => logoutUser());
        setState((prev) => ({ ...prev, token: null, user: null }));
        setStore({ isGuest: true });
        return Cookies.remove('rtoken');
    }, [logoutUser, setStore])

    const fetchUser = useCallback(async (): Promise<void> => {
        if (fetchingUserRef.current) return fetchingUserRef.current;
        const promise = (async () => {
            try {
                const { token, user } = await withProgress(() => refreshUser());
                Cookies.set('rtoken', token.refresh_token, token.expires_at);
                return setUser(token, user);
            } catch {
                setStore({ isExpired: true });
                Cookies.remove('rtoken');
                return setUser(null, null);
            }
        })()
        fetchingUserRef.current = promise;
        return promise;
    }, [refreshUser, setStore, setUser])

    const clearData = async () => {
        clearIdentities();
        clearHistory();
        clearFollowing();
        clearNotes();
        clearFlames();
        clearTags();
        clearSubscriptions();
    }

    const fetchUserData = async (
        accessToken: Token['access_token'],
        id: User['id'],
        username: User['username']
    ): Promise<void> => {
        const running = fetchingUserDataRef.current;
        if (running && running.id === id) return running.promise;
        const promise = (async () => {
            try {
                await clearData();
                const [identities, history, following, notes, flames, tags, subscriptions] = await Promise.all([
                    await getUserIdentities(accessToken),
                    await getUserDisplayNameHistory(username),
                    await searchUserFollowing(accessToken, username, 'sort=username,asc&size=9999'),
                    await getUserNotes(accessToken),
                    await getUserFlames(accessToken),
                    await findUserTags(accessToken, username),
                    await getUserSubscriptions(accessToken)
                ])
                if (fetchingUserDataRef.current && fetchingUserDataRef.current.id !== id) return;
                setIdentities(identities);
                setHistory(history);
                setFollowing(following);
                setNotes(notes);
                setFlames(flames);
                setTags(tags);
                setSubscriptions(subscriptions);
            } finally {
                if (fetchingUserDataRef.current?.id === id) {
                    fetchingUserDataRef.current = null;
                    setIsLoaded(true);
                }
            }
        })()
        fetchingUserDataRef.current = { id, promise };
        return promise;
    }

    const init = useCallback(async (): Promise<void> => {
        if (store.isFirstTimer || store.isGuest) return;
        if (shouldUseUserContext(pathname)) return await fetchUser();
    }, [fetchUser, pathname, store.isFirstTimer, store.isGuest])

    useEffect(() => {
        if (state.user) return;
        if (isStoreReady && isDraftsReady) init().finally(() => setState((prev) => ({ ...prev, isMounted: true })));
    }, [isStoreReady, pathname])

    const uId = state.user ? state.user.id : null;

    useEffect(() => {
        const { token, user } = state;
        if (!token || !user) return;
        fetchUserData(token.access_token, user.id, user.username);
    }, [uId])

    return (
        <UserContext.Provider value={{
            isMounted: state.isMounted,
            token: state.token,
            user: state.user,
            updateToken,
            updateUser,
            setUser,
            clearUser,
        }}>
            <QueryClientProvider client={queryClient}>
                {props.children}
            </QueryClientProvider>
        </UserContext.Provider>
    )

}

export default UserContext;