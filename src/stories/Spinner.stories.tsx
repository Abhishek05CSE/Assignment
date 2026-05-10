import type { Meta, StoryObj } from '@storybook/react';
import Spinner from '@/components/atoms/Spinner/Spinner';

/**
 * Spinner component for loading states.
 * Displays an animated loading indicator.
 */
const meta: Meta<typeof Spinner> = {
	title: 'Atoms/Spinner',
	component: Spinner,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'A loading spinner component with customizable size.',
			},
		},
	},
	tags: ['autodocs'],
	argTypes: {
		size: {
			control: { type: 'number', min: 16, max: 64 },
			description: 'Size of the spinner in pixels',
		},
		className: {
			control: 'text',
			description: 'Additional CSS classes',
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
	args: {},
};

// Sizes
export const Small: Story = {
	args: {
		size: 16,
	},
};

export const Medium: Story = {
	args: {
		size: 24,
	},
};

export const Large: Story = {
	args: {
		size: 32,
	},
};

export const ExtraLarge: Story = {
	args: {
		size: 48,
	},
};

// With custom styling
export const CustomColor: Story = {
	args: {
		size: 32,
		className: 'text-blue-500',
	},
};

export const InButton: Story = {
	render: (args) => (
		<button className='flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded'>
			<Spinner {...args} />
			Loading...
		</button>
	),
	args: {
		size: 16,
	},
};
