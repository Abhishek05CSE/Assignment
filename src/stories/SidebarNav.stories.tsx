import type { Meta, StoryObj } from '@storybook/react';
import { Home, Layers2, Landmark, BarChart3, Settings, CodeXml, Puzzle } from 'lucide-react';
import SidebarNav, { type NavItem } from '@/components/molecules/Sidebar/SidebarMenu';

/**
 * SidebarNav component with collapsible navigation items.
 * Features active route highlighting and icon+label items.
 */

const sampleNavItems: NavItem[] = [
	{
		title: 'Home',
		url: '/dashboard',
		icon: Home,
	},
	{
		title: 'Product Catalog',
		url: '/products',
		icon: Layers2,
		items: [
			{
				title: 'Features',
				url: '/products/features',
			},
			{
				title: 'Plans',
				url: '/products/plans',
			},
			{
				title: 'Coupons',
				url: '/products/coupons',
			},
			{
				title: 'Addons',
				url: '/products/addons',
			},
		],
	},
	{
		title: 'Billing',
		url: '/billing',
		icon: Landmark,
		items: [
			{
				title: 'Customers',
				url: '/billing/customers',
			},
			{
				title: 'Subscriptions',
				url: '/billing/subscriptions',
			},
			{
				title: 'Invoices',
				url: '/billing/invoices',
			},
		],
	},
	{
		title: 'Revenue',
		url: '/revenue',
		icon: BarChart3,
	},
	{
		title: 'Developers',
		url: '/developers',
		icon: CodeXml,
		items: [
			{
				title: 'API Keys',
				url: '/developers/api-keys',
			},
			{
				title: 'Webhooks',
				url: '/developers/webhooks',
			},
		],
	},
	{
		title: 'Integrations',
		url: '/integrations',
		icon: Puzzle,
	},
];

const meta: Meta<typeof SidebarNav> = {
	title: 'Organisms/SidebarNav',
	component: SidebarNav,
	parameters: {
		layout: 'fullscreen',
		docs: {
			description: {
				component: 'A collapsible sidebar navigation component with active route highlighting.',
			},
		},
	},
	tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
	args: {
		items: sampleNavItems,
	},
	decorators: [
		(Story) => (
			<div className='flex h-screen bg-gray-50'>
				<div className='w-64 bg-white border-r border-gray-200 p-4'>
					<div className='mb-6'>
						<h2 className='text-xl font-bold text-gray-900'>FlexPrice</h2>
					</div>
					<Story />
				</div>
				<div className='flex-1 p-8'>
					<div className='text-gray-600'>
						<p>Main content area</p>
						<p className='text-sm mt-2'>The sidebar on the left demonstrates the navigation structure.</p>
					</div>
				</div>
			</div>
		),
	],
};

// Collapsed sidebar view
export const Collapsed: Story = {
	args: {
		items: sampleNavItems,
	},
	decorators: [
		(Story) => (
			<div className='flex h-screen bg-gray-50'>
				<div className='w-20 bg-white border-r border-gray-200 p-2'>
					<div className='mb-4'>
						<div className='w-10 h-10 bg-gray-800 rounded text-white flex items-center justify-center font-bold'>F</div>
					</div>
					<Story />
				</div>
				<div className='flex-1 p-8'>
					<div className='text-gray-600'>
						<p>Main content area</p>
					</div>
				</div>
			</div>
		),
	],
};

// With many menu items
const extendedNavItems: NavItem[] = [
	...sampleNavItems,
	{
		title: 'Settings',
		url: '/settings',
		icon: Settings,
		items: [
			{
				title: 'General',
				url: '/settings/general',
			},
			{
				title: 'Team',
				url: '/settings/team',
			},
			{
				title: 'Billing',
				url: '/settings/billing',
			},
		],
	},
];

export const ExtendedMenu: Story = {
	args: {
		items: extendedNavItems,
	},
	decorators: [
		(Story) => (
			<div className='flex h-screen bg-gray-50'>
				<div className='w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto'>
					<div className='mb-6'>
						<h2 className='text-xl font-bold text-gray-900'>FlexPrice</h2>
					</div>
					<Story />
				</div>
				<div className='flex-1 p-8'>
					<div className='text-gray-600'>
						<p>Main content area</p>
					</div>
				</div>
			</div>
		),
	],
};

// Simple navigation without submenus
const simpleNavItems: NavItem[] = [
	{
		title: 'Dashboard',
		url: '/dashboard',
		icon: Home,
	},
	{
		title: 'Products',
		url: '/products',
		icon: Layers2,
	},
	{
		title: 'Customers',
		url: '/customers',
		icon: Landmark,
	},
	{
		title: 'Analytics',
		url: '/analytics',
		icon: BarChart3,
	},
];

export const SimpleNavigation: Story = {
	args: {
		items: simpleNavItems,
	},
	decorators: [
		(Story) => (
			<div className='flex h-screen bg-gray-50'>
				<div className='w-64 bg-white border-r border-gray-200 p-4'>
					<div className='mb-6'>
						<h2 className='text-xl font-bold text-gray-900'>App</h2>
					</div>
					<Story />
				</div>
				<div className='flex-1 p-8'>
					<div className='text-gray-600'>
						<p>Main content area</p>
					</div>
				</div>
			</div>
		),
	],
};
