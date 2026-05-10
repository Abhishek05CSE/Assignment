import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { useState } from 'react';
import SearchableSelect from '@/components/atoms/Select/SearchableSelect';

/**
 * SearchBar component with debounce and filtering.
 * Supports search within select options with real-time filtering.
 */
const meta: Meta<typeof SearchableSelect> = {
	title: 'Molecules/SearchBar',
	component: SearchableSelect,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'A searchable select component with real-time filtering.',
			},
		},
	},
	tags: ['autodocs'],
	argTypes: {
		label: {
			control: 'text',
			description: 'Label text for the search',
		},
		placeholder: {
			control: 'text',
			description: 'Placeholder text',
		},
		searchPlaceholder: {
			control: 'text',
			description: 'Placeholder for the search input',
		},
		disabled: {
			control: 'boolean',
			description: 'Whether the search is disabled',
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample options for search
const sampleOptions = [
	{ value: 'customer1', label: 'Acme Corporation' },
	{ value: 'customer2', label: 'Beta Industries' },
	{ value: 'customer3', label: 'Gamma Tech' },
	{ value: 'customer4', label: 'Delta Solutions' },
	{ value: 'customer5', label: 'Epsilon Labs' },
	{ value: 'customer6', label: 'Zeta Enterprises' },
];

// Wrapper component for controlled search
const ControlledSearchBar = (args: ComponentProps<typeof SearchableSelect>) => {
	const [value, setValue] = useState('');
	return <SearchableSelect {...args} value={value} onChange={setValue} options={sampleOptions} />;
};

// Default story
export const Default: Story = {
	render: (args: any) => <ControlledSearchBar {...args} />,
	args: {
		label: 'Search Customers',
		placeholder: 'Select a customer',
		searchPlaceholder: 'Type to search...',
	},
};

// Customer search
export const CustomerSearch: Story = {
	render: (args: any) => <ControlledSearchBar {...args} />,
	args: {
		label: 'Find Customer',
		placeholder: 'Search by company name',
		searchPlaceholder: 'Enter customer name...',
	},
};

// Plan search
const planOptions = [
	{ value: 'free', label: 'Free Plan' },
	{ value: 'starter', label: 'Starter Plan' },
	{ value: 'professional', label: 'Professional Plan' },
	{ value: 'enterprise', label: 'Enterprise Plan' },
];

const PlanSearchStory = (args: ComponentProps<typeof SearchableSelect>) => {
	const [value, setValue] = useState('');
	return <SearchableSelect {...args} value={value} onChange={setValue} options={planOptions} />;
};

export const PlanSearch: Story = {
	render: (args: any) => <PlanSearchStory {...args} />,
	args: {
		label: 'Select Plan',
		placeholder: 'Choose a plan',
		searchPlaceholder: 'Search plans...',
	},
};

// With description
const optionsWithDescription = [
	{ value: 'option1', label: 'Option 1', description: 'First option' },
	{ value: 'option2', label: 'Option 2', description: 'Second option' },
	{ value: 'option3', label: 'Option 3', description: 'Third option' },
];

const WithDescriptionStory = (args: ComponentProps<typeof SearchableSelect>) => {
	const [value, setValue] = useState('');
	return <SearchableSelect {...args} value={value} onChange={setValue} options={optionsWithDescription} />;
};

export const WithDescription: Story = {
	render: (args: any) => <WithDescriptionStory {...args} />,
	args: {
		label: 'Search with Descriptions',
		placeholder: 'Select...',
		searchPlaceholder: 'Type to search...',
	},
};

// Disabled
export const Disabled: Story = {
	render: (args: any) => <ControlledSearchBar {...args} />,
	args: {
		label: 'Disabled Search',
		placeholder: 'Cannot search',
		disabled: true,
	},
};

// Empty state
const NoOptionsComponent = () => {
	const [value, setValue] = useState('');
	return (
		<SearchableSelect
			value={value}
			onChange={setValue}
			options={[]}
			label='No Options Available'
			placeholder='No options found'
			noOptionsText='No customers available'
		/>
	);
};

export const NoOptions: Story = {
	render: () => <NoOptionsComponent />,
};

// With error
export const WithError: Story = {
	render: () => (
		<ControlledSearchBar
			label='Select Customer'
			placeholder='Choose a customer'
			error='Please select a valid customer'
			options={sampleOptions}
		/>
	),
};

// Interactive test
export const SearchTest: Story = {
	render: (args: any) => <ControlledSearchBar {...args} />,
	args: {
		label: 'Test Search',
		placeholder: 'Search...',
		searchPlaceholder: 'Type customer name',
	},
	play: async ({ canvasElement }: any) => {
		const canvas = within(canvasElement);
		const trigger = canvas.getByRole('combobox');

		await expect(trigger).toBeInTheDocument();
		await userEvent.click(trigger);

		// Search for option
		const searchInput = canvas.getByPlaceholderText('Type customer name');
		await userEvent.type(searchInput, 'Acme');

		// Verify option appears
		const option = await canvas.findByText('Acme Corporation');
		await expect(option).toBeInTheDocument();
	},
};
