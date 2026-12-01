import type {ReactNode} from 'react';
import clsx from 'clsx';
import {useLocation} from '@docusaurus/router';
import DropdownNavbarItem from '@theme-original/NavbarItem/DropdownNavbarItem';
import type DropdownNavbarItemType from '@theme/NavbarItem/DropdownNavbarItem';
import type {WrapperProps} from '@docusaurus/types';

type Props = WrapperProps<typeof DropdownNavbarItemType>;

// On wide screens Docusaurus never marks a dropdown as the current section. Mark it, like Play or Help, when one of
// its items says the page is theirs (activeBaseRegex in docusaurus.config.ts). The phone menu already does this.
export default function DropdownNavbarItemWrapper(props: Props): ReactNode {
    const {pathname} = useLocation();
    const here =
        !props.mobile &&
        props.items.some((item) => {
            const regex = (item as {activeBaseRegex?: string}).activeBaseRegex;
            return typeof regex === 'string' && new RegExp(regex).test(pathname);
        });
    return <DropdownNavbarItem {...props} className={clsx(props.className, here && 'navbar__link--active')} />;
}
