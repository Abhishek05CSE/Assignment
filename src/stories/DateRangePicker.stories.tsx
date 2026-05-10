import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { useState, type ComponentProps } from 'react';
import DateRangePicker from '@/components/atoms/DateRangePicker/DateRangePicker';

/**
 * DateRangePicker component for selecting date ranges.
 * Used for analytics filtering and date-based queries.
 */
const meta: Meta<typeof DateRangePicker> = {
	title: 'Molecules/DateRangePicker',
	component: DateRangePicker,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'A date range picker component for selecting start and end dates.',
			},
		},
	},
	tags: ['autodocs'],
	argTypes: {
		placeholder: {
			control: 'text',
			description: 'Placeholder text when no dates are selected',
		},
		disabled: {
			control: 'boolean',
			description: 'Whether the date picker is disabled',
		},
		title: {
			control: 'text',
			description: 'Title/label for the date picker',
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

// Wrapper component for controlled date range picker
const ControlledDateRangePicker = (args: ComponentProps<typeof DateRangePicker>) => {
	const [dates, setDates] = useState<{ startDate?: Date; endDate?: Date }>({});

	return <DateRangePicker {...args} startDate={dates.startDate} endDate={dates.endDate} onChange={setDates} />;
};

// Default story
export const Default: Story = {
	render: () => <ControlledDateRangePicker placeholder='Select date range' onChange={() => {}} />,
};

// With title
export const WithTitle: Story = {
	render: () => <ControlledDateRangePicker title='Analytics Period' placeholder='Choose date range' onChange={() => {}} />,
};

// Pre-selected dates
export const PreSelected: Story = {
	render: () => (
		<ControlledDateRangePicker
			startDate={new Date(2024, 0, 1)}
			endDate={new Date(2024, 0, 31)}
			placeholder='Jan 2024'
			onChange={() => {}}
		/>
	),
};

// Disabled
export const Disabled: Story = {
	render: () => <ControlledDateRangePicker placeholder='Cannot select dates' disabled onChange={() => {}} />,
};

// With constraints
export const WithConstraints: Story = {
	render: () => (
		<ControlledDateRangePicker
			placeholder='Select within 2024'
			minDate={new Date(2024, 0, 1)}
			maxDate={new Date(2024, 11, 31)}
			onChange={() => {}}
		/>
	),
};

// Common use cases
export const Last7Days: Story = {
	render: () => {
		const today = new Date();
		const lastWeek = new Date(today);
		lastWeek.setDate(today.getDate() - 7);

		return (
			<ControlledDateRangePicker startDate={lastWeek} endDate={today} title='Last 7 Days' placeholder='Last week' onChange={() => {}} />
		);
	},
};

export const ThisMonth: Story = {
	render: () => {
		const today = new Date();
		const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

		return (
			<ControlledDateRangePicker
				startDate={startOfMonth}
				endDate={today}
				title='This Month'
				placeholder='Current month'
				onChange={() => {}}
			/>
		);
	},
};

export const LastMonth: Story = {
	render: () => {
		const today = new Date();
		const startOfLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
		const endOfLastMonth = new Date(today.getFullYear(), today.getMonth(), 0);

		return (
			<ControlledDateRangePicker
				startDate={startOfLastMonth}
				endDate={endOfLastMonth}
				title='Last Month'
				placeholder='Previous month'
				onChange={() => {}}
			/>
		);
	},
};

// Interactive test
export const SelectionTest: Story = {
	render: () => <ControlledDateRangePicker title='Test Date Picker' placeholder='Click to select dates' onChange={() => {}} />,
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);

		// Find the trigger button
		const trigger = canvas.getByRole('button');
		await expect(trigger).toBeInTheDocument();

		// Note: Testing actual date selection would require more complex setup
		// with calendar interactions
	},
};
