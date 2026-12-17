'use client';

import { Header } from "../Header";
import { NonsponsorCard } from './nonsponsor';
import { SponsorCard } from './sponsor';
import { useUser } from "@/data/hooks";

const Page = () => {

    const { user } = useUser();

    if (user) return (
        <>
            <Header goBack="/settings" title="Patrocínio" />
            {user.dev || user.sponsor
                ? <SponsorCard />
                : <NonsponsorCard />
            }
        </>
    )

    return null;

}

export default Page;