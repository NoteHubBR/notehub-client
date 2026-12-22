import { useContext } from 'react';
import { UserChatContext } from '../contexts';

export const useChat = () => useContext(UserChatContext);