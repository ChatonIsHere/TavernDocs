import type {ReactNode} from 'react';
import Navbar from '@theme-original/Navbar';
import type NavbarType from '@theme/Navbar';
import type {WrapperProps} from '@docusaurus/types';
import {TavernBar} from '@site/src/components/TavernChrome';

type Props = WrapperProps<typeof NavbarType>;

// The bar every Modding Tavern site shares, above the docs' own navbar (sections and search).
export default function NavbarWrapper(props: Props): ReactNode {
    return (
        <>
            <TavernBar current="docs" logo="/img/logo.png" />
            <Navbar {...props} />
        </>
    );
}
