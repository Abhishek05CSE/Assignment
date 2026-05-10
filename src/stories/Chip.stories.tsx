import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import Chip from '@/components/atoms/Chip/Chip';

/**
 * Chip component for displaying status badges and labels.
 * Supports different variants for various states and can be clickable.
 */
const meta: Meta<typeof Chip> = {
	title: 'Atoms/Chip',
	component: Chip,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'A status badge component with multiple variants and optional click functionality.',
			},
		},
	},
	tags: ['autodocs'],
	argTypes: {
		variant: {
			control: { type: 'select' },
			options: ['default', 'success', 'warning', 'failed', 'info'],
			description: 'The visual style variant of the chip',
		},
		label: {
			control: 'text',
			description: 'The main content of the chip',
		},
		disabled: {
			control: 'boolean',
			description: 'Whether the chip is disabled',
		},
		onClick: {
			action: 'clicked',
			description: 'Click handler for the chip',
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
	args: {
		label: 'Default',
	},
};

// Variants
export const Success: Story = {
	args: {
		label: 'Active',
		variant: 'success',
	},
};

export const Warning: Story = {
	args: {
		label: 'Pending',
		variant: 'warning',
	},
};

export const Failed: Story = {
	args: {
		label: 'Failed',
		variant: 'failed',
	},
};

export const Info: Story = {
	args: {
		label: 'Info',
		variant: 'info',
	},
};

// States
export const Disabled: Story = {
	args: {
		label: 'Disabled',
		disabled: true,
	},
};

// With icons
export const WithIcon: Story = {
	args: {
		label: 'Plan',
		icon: '📋',
		variant: 'success',
	},
};

// Clickable
export const Clickable: Story = {
	args: {
		label: 'Click me',
		variant: 'info',
		onClick: () => alert('Chip clicked!'),
	},
};

// Interactive test
export const ClickTest: Story = {
	args: {
		label: 'Test Click',
		variant: 'success',
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const chip = canvas.getByText('Test Click');

		await expect(chip).toBeInTheDocument();
		await userEvent.click(chip);
		// The onClick would be called if provided
	},
};
