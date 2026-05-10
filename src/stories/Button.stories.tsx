import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import Button from '@/components/atoms/Button/Button';

/**
 * Button component with various variants, sizes, and states.
 * Supports loading state, icons, and different visual styles.
 */
const meta: Meta<typeof Button> = {
	title: 'Atoms/Button',
	component: Button,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'A versatile button component with multiple variants and states.',
			},
		},
	},
	tags: ['autodocs'],
	argTypes: {
		variant: {
			control: { type: 'select' },
			options: ['default', 'black', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
			description: 'The visual style of the button',
		},
		size: {
			control: { type: 'select' },
			options: ['xs', 'sm', 'default', 'lg', 'icon'],
			description: 'The size of the button',
		},
		isLoading: {
			control: 'boolean',
			description: 'Shows loading spinner and disables button',
		},
		disabled: {
			control: 'boolean',
			description: 'Disables the button',
		},
		children: {
			control: 'text',
			description: 'The button content',
		},
		prefixIcon: {
			control: false,
			description: 'Icon to display before the text',
		},
		suffixIcon: {
			control: false,
			description: 'Icon to display after the text',
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
	args: {
		children: 'Click me',
	},
};

// Variants
export const Primary: Story = {
	args: {
		variant: 'default',
		children: 'Primary Button',
	},
};

export const Secondary: Story = {
	args: {
		variant: 'secondary',
		children: 'Secondary Button',
	},
};

export const Outline: Story = {
	args: {
		variant: 'outline',
		children: 'Outline Button',
	},
};

export const Ghost: Story = {
	args: {
		variant: 'ghost',
		children: 'Ghost Button',
	},
};

export const Destructive: Story = {
	args: {
		variant: 'destructive',
		children: 'Delete',
	},
};

export const Link: Story = {
	args: {
		variant: 'link',
		children: 'Link Button',
	},
};

// Sizes
export const Small: Story = {
	args: {
		size: 'sm',
		children: 'Small Button',
	},
};

export const Large: Story = {
	args: {
		size: 'lg',
		children: 'Large Button',
	},
};

export const ExtraSmall: Story = {
	args: {
		size: 'xs',
		children: 'XS Button',
	},
};

export const IconOnly: Story = {
	args: {
		size: 'icon',
		children: '🔍',
	},
};

// States
export const Loading: Story = {
	args: {
		isLoading: true,
		children: 'Loading...',
	},
};

export const Disabled: Story = {
	args: {
		disabled: true,
		children: 'Disabled',
	},
};

// With icons
export const WithPrefixIcon: Story = {
	args: {
		children: 'Save',
		prefixIcon: '💾',
	},
};

export const WithSuffixIcon: Story = {
	args: {
		children: 'Download',
		suffixIcon: '⬇️',
	},
};

// Interactive test
export const ClickTest: Story = {
	args: {
		children: 'Click me to test',
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const button = canvas.getByRole('button', { name: /click me to test/i });

		await expect(button).toBeInTheDocument();
		await userEvent.click(button);
		// In a real app, you might check for some side effect here
	},
};
