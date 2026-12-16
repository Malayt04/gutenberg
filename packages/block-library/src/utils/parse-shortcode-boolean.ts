/**
 * Parses a shortcode attribute like WordPress Core's wp_validate_boolean().
 *
 * @param value The shortcode attribute value.
 * @return Whether the attribute is enabled.
 */
export function parseShortcodeBoolean( value?: string ): boolean {
	return !! value && value !== '0' && value.toLowerCase() !== 'false';
}
