'use client';

import { Main } from "./main";
import { Template } from "@/components/templates";
import { useUser } from "@/data/hooks";

const Page = () => {

    const { isMounted, user } = useUser();

    if (!isMounted) return <></>;

    if (user && user.sponsor) return <Main />;

    return <Template.Forbidden />;

}

export default Page;