import type { Meta, StoryObj } from '@storybook/react';
import { getStatusChip, getPaymentStatusChip } from '@/components/molecules/InvoiceTable/InvoiceTable';

/**
 * InvoiceStatusBadge components for displaying invoice and payment status.
 * Maps status strings to colored chips with appropriate styling.
 */
const meta: Meta<unknown> = {
	title: 'Molecules/InvoiceStatusBadge',
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'Status badge utilities for displaying invoice and payment statuses.',
			},
		},
	},
	tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<unknown>;

// Invoice Status Stories
export const InvoiceStatusDraft: Story = {
	render: () => getStatusChip('DRAFT'),
	name: 'Invoice Status - Draft',
};

export const InvoiceStatusFinalized: Story = {
	render: () => getStatusChip('FINALIZED'),
	name: 'Invoice Status - Finalized',
};

export const InvoiceStatusVoided: Story = {
	render: () => getStatusChip('VOIDED'),
	name: 'Invoice Status - Voided',
};

export const InvoiceStatusSkipped: Story = {
	render: () => getStatusChip('SKIPPED'),
	name: 'Invoice Status - Skipped',
};

export const InvoiceStatusUnknown: Story = {
	render: () => getStatusChip('UNKNOWN'),
	name: 'Invoice Status - Unknown',
};

// Payment Status Stories
export const PaymentStatusPending: Story = {
	render: () => getPaymentStatusChip('PENDING'),
	name: 'Payment Status - Pending',
};

export const PaymentStatusInitiated: Story = {
	render: () => getPaymentStatusChip('INITIATED'),
	name: 'Payment Status - Initiated',
};

export const PaymentStatusSucceeded: Story = {
	render: () => getPaymentStatusChip('SUCCEEDED'),
	name: 'Payment Status - Succeeded',
};

export const PaymentStatusFailed: Story = {
	render: () => getPaymentStatusChip('FAILED'),
	name: 'Payment Status - Failed',
};

export const PaymentStatusRefunded: Story = {
	render: () => getPaymentStatusChip('REFUNDED'),
	name: 'Payment Status - Refunded',
};

export const PaymentStatusPartiallyRefunded: Story = {
	render: () => getPaymentStatusChip('PARTIALLY_REFUNDED'),
	name: 'Payment Status - Partially Refunded',
};

export const PaymentStatusOverpaid: Story = {
	render: () => getPaymentStatusChip('OVERPAID'),
	name: 'Payment Status - Overpaid',
};

export const PaymentStatusUnknown: Story = {
	render: () => getPaymentStatusChip('UNKNOWN'),
	name: 'Payment Status - Unknown',
};

// All Statuses Overview
export const AllStatuses: Story = {
	render: () => (
		<div className='space-y-6'>
			<div>
				<h3 className='text-lg font-semibold mb-3'>Invoice Statuses</h3>
				<div className='flex flex-wrap gap-2'>
					<div className='flex items-center gap-2'>
						<span className='text-sm text-gray-600'>Draft:</span>
						{getStatusChip('DRAFT')}
					</div>
					<div className='flex items-center gap-2'>
						<span className='text-sm text-gray-600'>Finalized:</span>
						{getStatusChip('FINALIZED')}
					</div>
					<div className='flex items-center gap-2'>
						<span className='text-sm text-gray-600'>Voided:</span>
						{getStatusChip('VOIDED')}
					</div>
					<div className='flex items-center gap-2'>
						<span className='text-sm text-gray-600'>Skipped:</span>
						{getStatusChip('SKIPPED')}
					</div>
				</div>
			</div>
			<div>
				<h3 className='text-lg font-semibold mb-3'>Payment Statuses</h3>
				<div className='flex flex-wrap gap-2'>
					<div className='flex items-center gap-2'>
						<span className='text-sm text-gray-600'>Pending:</span>
						{getPaymentStatusChip('PENDING')}
					</div>
					<div className='flex items-center gap-2'>
						<span className='text-sm text-gray-600'>Initiated:</span>
						{getPaymentStatusChip('INITIATED')}
					</div>
					<div className='flex items-center gap-2'>
						<span className='text-sm text-gray-600'>Succeeded:</span>
						{getPaymentStatusChip('SUCCEEDED')}
					</div>
					<div className='flex items-center gap-2'>
						<span className='text-sm text-gray-600'>Failed:</span>
						{getPaymentStatusChip('FAILED')}
					</div>
					<div className='flex items-center gap-2'>
						<span className='text-sm text-gray-600'>Refunded:</span>
						{getPaymentStatusChip('REFUNDED')}
					</div>
				</div>
			</div>
		</div>
	),
	name: 'All Statuses Overview',
};
