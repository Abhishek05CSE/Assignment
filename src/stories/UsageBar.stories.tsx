import type { Meta, StoryObj } from '@storybook/react';
import Progress from '@/components/atoms/Progress/Progress';

/**
 * UsageBar component for displaying usage progress against limits.
 * Shows used vs. entitled units with customizable styling.
 */
const meta: Meta<typeof Progress> = {
	title: 'Molecules/UsageBar',
	component: Progress,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'A progress bar component for displaying usage metrics.',
			},
		},
	},
	tags: ['autodocs'],
	argTypes: {
		value: {
			control: { type: 'number', min: 0, max: 100 },
			description: 'Progress value as percentage (0-100)',
		},
		label: {
			control: 'text',
			description: 'Label text to display below the progress bar',
		},
		indicatorColor: {
			control: 'text',
			description: 'CSS class for the progress indicator color',
		},
		backgroundColor: {
			control: 'text',
			description: 'CSS class for the background color',
		},
		labelColor: {
			control: 'text',
			description: 'CSS class for the label text color',
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
	args: {
		value: 65,
		label: 'API Calls: 6,500 / 10,000',
	},
};

// Different usage levels
export const LowUsage: Story = {
	args: {
		value: 25,
		label: 'Storage: 25GB / 100GB',
		indicatorColor: 'bg-green-500',
	},
};

export const MediumUsage: Story = {
	args: {
		value: 60,
		label: 'Bandwidth: 60GB / 100GB',
		indicatorColor: 'bg-yellow-500',
	},
};

export const HighUsage: Story = {
	args: {
		value: 85,
		label: 'Requests: 8,500 / 10,000',
		indicatorColor: 'bg-orange-500',
	},
};

export const FullUsage: Story = {
	args: {
		value: 100,
		label: 'Seats: 50 / 50',
		indicatorColor: 'bg-red-500',
	},
};

export const OverUsage: Story = {
	args: {
		value: 110,
		label: 'Usage: 1,100 / 1,000 (Over limit)',
		indicatorColor: 'bg-red-600',
	},
};

// Custom styling
export const CustomStyling: Story = {
	args: {
		value: 75,
		label: 'Custom Progress Bar',
		indicatorColor: 'bg-purple-500',
		backgroundColor: 'bg-gray-200',
		labelColor: 'text-purple-700',
	},
};

// Usage with different metrics
export const ApiCalls: Story = {
	args: {
		value: 45,
		label: 'API Calls: 4,500 / 10,000',
		indicatorColor: 'bg-blue-500',
	},
};

export const DataTransfer: Story = {
	args: {
		value: 78,
		label: 'Data Transfer: 78GB / 100GB',
		indicatorColor: 'bg-cyan-500',
	},
};

export const UserSeats: Story = {
	args: {
		value: 32,
		label: 'User Seats: 32 / 100',
		indicatorColor: 'bg-green-500',
	},
};

// Interactive example
export const Interactive: Story = {
	render: (args) => (
		<div className='space-y-4'>
			<Progress {...args} />
			<div className='text-sm text-gray-600'>
				This progress bar shows current usage against the limit. The color indicates the usage level.
			</div>
		</div>
	),
	args: {
		value: 67,
		label: 'Monthly Usage: 67%',
		indicatorColor: 'bg-gradient-to-r from-blue-500 to-purple-500',
	},
};
