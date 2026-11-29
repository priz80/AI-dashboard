interface NavItems {
    icon: string;
    label: string;
    path: string;
}

export const navItems: NavItems[] = [{
icon: 'R',
label: 'Runs',
path: '/runs'
},
{
icon: 'P',
label: 'Projects',
path: '/projects'
    },
    {
icon: 'D',
label: 'Devboxes',
path: '/devboxes'
    },
    {
icon: 'V',
label: 'Previews',
path: '/previews'
    },
    {
icon: 'S',
label: 'Snapshots',
path: '/snapshots'
    }
];