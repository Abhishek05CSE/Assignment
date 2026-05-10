import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import PricingCard from '@/components/molecules/PricingCard/PricingCard';
import { PlanType } from '@/constants/planTypes';

/**
 * PricingCard component for displaying pricing tiers and plans.
 * Shows pricing details, entitlements, and usage-based charges.
 */

const basePricingCard: ComponentProps<typeof PricingCard> = {
	id: 'plan-1',
	name: 'Professional',
	description: 'Perfect for growing teams',
	price: {
		amount: '99',
		currency: 'USD',
		billingPeriod: 'month',
		displayType: PlanType.FIXED,
	},
	entitlements: [
		{
			id: 'ent-1',
			feature_id: 'feat-1',
			name: 'Team Members',
			type: 'STATIC',
			value: 10,
		},
		{
			id: 'ent-2',
			feature_id: 'feat-2',
			name: 'API Requests',
			type: 'METERED',
			value: '100000',
			usage_reset_period: 'MONTHLY',
		},
		{
			id: 'ent-3',
			feature_id: 'feat-3',
			name: 'Priority Support',
			type: 'BOOLEAN',
			value: true,
		},
	],
};

const meta: Meta<typeof PricingCard> = {
	title: 'Organisms/PricingCard',
	component: PricingCard,
	parameters: {
		layout: 'centered',
		docs: {
			description: {
				component: 'A pricing card component for displaying plan details and features.',
			},
		},
	},
	tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
	args: basePricingCard,
};

// Free plan
export const FreePlan: Story = {
	args: {
		...basePricingCard,
		id: 'plan-free',
		name: 'Free',
		description: 'Get started for free',
		price: {
			currency: 'USD',
			displayType: PlanType.FREE,
		},
		entitlements: [
			{
				id: 'ent-1',
				feature_id: 'feat-1',
				name: 'Team Members',
				type: 'STATIC',
				value: 1,
			},
			{
				id: 'ent-2',
				feature_id: 'feat-2',
				name: 'API Requests',
				type: 'METERED',
				value: '10000',
				usage_reset_period: 'MONTHLY',
			},
		],
	},
};

// Usage-based pricing
export const UsageBasedPlan: Story = {
	args: {
		...basePricingCard,
		id: 'plan-usage',
		name: 'Pay-as-You-Go',
		price: {
			currency: 'USD',
			displayType: PlanType.USAGE_ONLY,
		},
		usageCharges: [
			{
				amount: '0.10',
				currency: 'USD',
				billing_model: 'FLAT_FEE',
				matter_name: 'API Calls',
				meter_name: 'api_calls',
			},
			{
				amount: '0.05',
				currency: 'USD',
				billing_model: 'FLAT_FEE',
				matter_name: 'Data Transfer',
				meter_name: 'data_transfer',
			},
		],
		entitlements: [],
	},
};

// Hybrid pricing
export const HybridPlan: Story = {
	args: {
		...basePricingCard,
		id: 'plan-hybrid',
		name: 'Growth',
		description: 'Best value for scaling',
		price: {
			amount: '199',
			currency: 'USD',
			billingPeriod: 'month',
			displayType: PlanType.HYBRID_PAID,
		},
		usageCharges: [
			{
				amount: '0.05',
				currency: 'USD',
				billing_model: 'FLAT_FEE',
				matter_name: 'API Calls',
				meter_name: 'api_calls',
			},
		],
		entitlements: [
			{
				id: 'ent-1',
				feature_id: 'feat-1',
				name: 'Team Members',
				type: 'STATIC',
				value: 50,
			},
			{
				id: 'ent-2',
				feature_id: 'feat-2',
				name: 'API Requests',
				type: 'METERED',
				value: '1000000',
				usage_reset_period: 'MONTHLY',
			},
		],
		creditGrants: [
			{
				name: 'Monthly Credits',
				credits: 1000,
				cadence: 'recurring',
				period: 'monthly',
			},
		],
	},
};

// Enterprise plan
export const EnterprisePlan: Story = {
	args: {
		...basePricingCard,
		id: 'plan-enterprise',
		name: 'Enterprise',
		description: 'Custom solution for your needs',
		price: {
			currency: 'USD',
			displayType: PlanType.FIXED,
		},
		entitlements: [
			{
				id: 'ent-1',
				feature_id: 'feat-1',
				name: 'Unlimited Team Members',
				type: 'BOOLEAN',
				value: true,
			},
			{
				id: 'ent-2',
				feature_id: 'feat-2',
				name: '24/7 Priority Support',
				type: 'BOOLEAN',
				value: true,
			},
			{
				id: 'ent-3',
				feature_id: 'feat-3',
				name: 'Custom Integrations',
				type: 'BOOLEAN',
				value: true,
			},
			{
				id: 'ent-4',
				feature_id: 'feat-4',
				name: 'SLA Guarantee',
				type: 'STATIC',
				value: '99.9%',
			},
		],
	},
};

// Multiple cards showcase
export const MultipleCards: Story = {
	render: () => (
		<div className='grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl'>
			<PricingCard {...(FreePlan.args as ComponentProps<typeof PricingCard>)} />
			<PricingCard {...(Default.args as ComponentProps<typeof PricingCard>)} />
			<PricingCard {...(EnterprisePlan.args as ComponentProps<typeof PricingCard>)} />
		</div>
	),
	parameters: {
		layout: 'padded',
	},
};

// Preview mode (for onboarding)
export const PreviewMode: Story = {
	args: {
		...basePricingCard,
		isPreview: true,
	},
};
