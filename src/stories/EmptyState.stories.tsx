import type { Meta, StoryObj } from '@storybook/react';
import NoDataCard from '@/components/atoms/NoDataCard/NoDataCard';
import Button from '@/components/atoms/Button/Button';

/**
 * EmptyState component for displaying empty state UI.
 * Shows icon, headline, subtext, and CTA button.
 */
const meta: Meta<typeof NoDataCard> = {
	title: 'Organisms/EmptyState',
	component: NoDataCard,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'An empty state card component for displaying when no data is available.',
			},
		},
	},
	tags: ['autodocs'],
	argTypes: {
		title: {
			control: 'text',
			description: 'Headline text for the empty state',
		},
		subtitle: {
			control: 'text',
			description: 'Subtext describing the empty state',
		},
		cta: {
			control: false,
			description: 'Call-to-action button',
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default empty state
export const Default: Story = {
	args: {
		title: 'No data available',
		subtitle: 'Start by creating your first item',
	},
};

// With CTA
export const WithCTA: Story = {
	args: {
		title: 'No customers yet',
		subtitle: 'Add your first customer to get started',
		cta: <Button variant='default'>Add Customer</Button>,
	},
};

// Empty customers
export const NoCustomers: Story = {
	args: {
		title: 'No customers found',
		subtitle: 'Create your first customer to begin managing subscriptions',
		cta: <Button>Create Customer</Button>,
	},
};

// Empty invoices
export const NoInvoices: Story = {
	args: {
		title: 'No invoices',
		subtitle: 'Invoices will appear here once you create subscriptions',
	},
};

// Empty subscriptions
export const NoSubscriptions: Story = {
	args: {
		title: 'No subscriptions yet',
		subtitle: 'Add customers and create subscriptions to see them here',
		cta: <Button>Create Subscription</Button>,
	},
};

// Search empty state
export const SearchEmpty: Story = {
	args: {
		title: 'No results found',
		subtitle: 'Try adjusting your filters or search criteria',
		cta: <Button variant='outline'>Clear Filters</Button>,
	},
};

// Filter empty state
export const FilterEmpty: Story = {
	args: {
		title: 'No items match your filters',
		subtitle: 'The selected filters returned no results',
		cta: <Button variant='outline'>Reset Filters</Button>,
	},
};

// Error empty state
export const ErrorEmpty: Story = {
	args: {
		title: 'Something went wrong',
		subtitle: 'We encountered an error loading your data',
		cta: <Button>Retry</Button>,
	},
};

// Loading empty state
export const LoadingEmpty: Story = {
	args: {
		title: 'Loading your data',
		subtitle: 'Please wait while we fetch your information...',
	},
};
