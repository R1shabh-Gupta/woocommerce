/**
 * External dependencies
 */
import { InnerBlocks, useBlockEditContext } from '@wordpress/block-editor';

/**
 * Internal dependencies
 */
import './editor.scss';
import { useForcedLayout, getAllowedBlocks } from '../../cart-checkout-shared';

export const AdditionalFields = ( {
	block,
}: {
	// Name of the parent block.
	block: string;
} ): JSX.Element => {
	const { clientId, isSelected } = useBlockEditContext();
	const allowedBlocks = getAllowedBlocks( block );

	useForcedLayout( {
		clientId,
		registeredBlocks: allowedBlocks,
	} );

	return (
		<div className="wc-block-checkout__additional_fields">
			<InnerBlocks
				allowedBlocks={ allowedBlocks }
				// Since WP 7.2, an empty area shows a placeholder paragraph even when unselected, so only allow it while the step is selected.
				// @ts-expect-error The @types package lacks `false`, which Gutenberg supports to disable the appender.
				renderAppender={ isSelected ? undefined : false }
			/>
		</div>
	);
};

export const AdditionalFieldsContent = (): JSX.Element => (
	<InnerBlocks.Content />
);
