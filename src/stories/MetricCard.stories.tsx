import type { Meta, StoryObj } from '@storybook/react';
import MetricCard from '@/components/molecules/MetricCard';

/**
 * MetricCard component for displaying KPI metrics on dashboards.
 * Shows title, value, and optional trend indicators.
 */
const meta: Meta<typeof MetricCard> = {
	title: 'Molecules/MetricCard',
	component: MetricCard,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'A card component for displaying key metrics and KPIs.',
			},
		},
	},
	tags: ['autodocs'],
	argTypes: {
		title: {
			control: 'text',
			description: 'The title/label of the metric',
		},
		value: {
			control: 'number',
			description: 'The numeric value to display',
		},
		currency: {
			control: 'text',
			description: 'Currency code for formatting (e.g., USD, EUR)',
		},
		isPercent: {
			control: 'boolean',
			description: 'Whether to display the value as a percentage',
		},
		showChangeIndicator: {
			control: 'boolean',
			description: 'Whether to show trend up/down arrow',
		},
		isNegative: {
			control: 'boolean',
			description: 'Whether the trend is negative (red down arrow)',
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
	args: {
		title: 'Total Revenue',
		value: 125000,
		currency: 'USD',
	},
};

// Currency examples
export const CurrencyUSD: Story = {
	args: {
		title: 'Monthly Revenue',
		value: 45678.9,
		currency: 'USD',
	},
};

export const CurrencyEUR: Story = {
	args: {
		title: 'Revenue',
		value: 32123.45,
		currency: 'EUR',
	},
};

// Percentage
export const Percentage: Story = {
	args: {
		title: 'Growth Rate',
		value: 12.5,
		isPercent: true,
	},
};

// With trend indicators
export const PositiveTrend: Story = {
	args: {
		title: 'Active Users',
		value: 15420,
		showChangeIndicator: true,
		isNegative: false,
	},
};

export const NegativeTrend: Story = {
	args: {
		title: 'Churn Rate',
		value: 3.2,
		isPercent: true,
		showChangeIndicator: true,
		isNegative: true,
	},
};

// Plain number
export const PlainNumber: Story = {
	args: {
		title: 'Total Customers',
		value: 2847,
	},
};

// Large numbers
export const LargeNumber: Story = {
	args: {
		title: 'API Calls',
		value: 1250000,
	},
};
