import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import FlexpriceTable, { ColumnData } from '@/components/molecules/Table/Table';

// Sample data
const sampleData = [
	{ id: 1, name: 'John Doe', email: 'john@example.com', status: 'Active', amount: 1250.5 },
	{ id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Inactive', amount: 890.25 },
	{ id: 3, name: 'Bob Johnson', email: 'bob@example.com', status: 'Active', amount: 2100.75 },
	{ id: 4, name: 'Alice Brown', email: 'alice@example.com', status: 'Pending', amount: 675.0 },
];

// Sample columns
const sampleColumns: ColumnData[] = [
	{ title: 'ID', fieldName: 'id', width: 80 },
	{ title: 'Name', fieldName: 'name', flex: 2 },
	{ title: 'Email', fieldName: 'email', flex: 3 },
	{ title: 'Status', fieldName: 'status', width: 100 },
	{ title: 'Amount', fieldName: 'amount', width: 120, align: 'right' },
];

/**
 * DataTable component for displaying tabular data with sorting, pagination, and empty states.
 * Supports virtual scrolling for large datasets.
 */
const meta: Meta<typeof FlexpriceTable> = {
	title: 'Molecules/DataTable',
	component: FlexpriceTable,
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				component: 'A flexible table component for displaying data with various features.',
			},
		},
	},
	tags: ['autodocs'],
	argTypes: {
		data: {
			control: false,
			description: 'Array of data objects to display',
		},
		columns: {
			control: false,
			description: 'Column definitions for the table',
		},
		variant: {
			control: { type: 'select' },
			options: ['default', 'no-bordered'],
			description: 'Visual style variant of the table',
		},
		showEmptyRow: {
			control: 'boolean',
			description: 'Whether to show empty row when no data',
		},
		hideBottomBorder: {
			control: 'boolean',
			description: 'Whether to hide the bottom border',
		},
	},
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
	args: {
		data: sampleData,
		columns: sampleColumns,
	},
};

// Empty state
export const Empty: Story = {
	args: {
		data: [],
		columns: sampleColumns,
		showEmptyRow: true,
	},
};

// No borders variant
export const NoBorders: Story = {
	args: {
		data: sampleData,
		columns: sampleColumns,
		variant: 'no-bordered',
	},
};

// Clickable rows
export const ClickableRows: Story = {
	args: {
		data: sampleData,
		columns: sampleColumns,
		onRowClick: (row: any) => alert(`Clicked row: ${row.name}`),
	},
};

// Large dataset (simulating virtual scroll)
const largeData = Array.from({ length: 100 }, (_, i) => ({
	id: i + 1,
	name: `User ${i + 1}`,
	email: `user${i + 1}@example.com`,
	status: i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Inactive' : 'Pending',
	amount: Math.random() * 1000,
}));

export const LargeDataset: Story = {
	args: {
		data: largeData,
		columns: sampleColumns,
	},
};

// Interactive test
export const RowClickTest: Story = {
	args: {
		data: sampleData.slice(0, 2),
		columns: sampleColumns,
		onRowClick: (row: any) => console.log('Row clicked:', row),
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const firstRow = canvas.getByText('John Doe').closest('tr');

		await expect(firstRow).toBeInTheDocument();
		// Note: Row click testing would require more complex setup
	},
};
