/* global wp */
(function (blocks, element, blockEditor, components, i18n) {
    'use strict';
    const el = element.createElement;
    const __ = (text) => i18n.__(text, 'gutenberg-store-notice');
    const { useBlockProps, InspectorControls } = blockEditor;
    const { PanelBody, TextControl, TextareaControl, SelectControl } = components;
    const allowedTones = ['info', 'success', 'warning'];

    function noticeClass(tone) {
        return 'store-notice--' + (allowedTones.includes(tone) ? tone : 'info');
    }

    function noticeContent(attributes) {
        return [
            el('p', { className: 'store-notice__heading', key: 'heading' }, el('strong', null, attributes.heading)),
            el('p', { className: 'store-notice__message', key: 'message' }, attributes.message)
        ];
    }

    blocks.registerBlockType('portfolio/store-notice', {
        edit: function Edit({ attributes, setAttributes }) {
            const props = useBlockProps({ className: noticeClass(attributes.tone) });
            return el(element.Fragment, null,
                el(InspectorControls, null,
                    el(PanelBody, { title: __('Notice settings'), initialOpen: true },
                        el(TextControl, {
                            label: __('Heading'), value: attributes.heading,
                            onChange: (heading) => setAttributes({ heading })
                        }),
                        el(TextareaControl, {
                            label: __('Message'), value: attributes.message,
                            onChange: (message) => setAttributes({ message })
                        }),
                        el(SelectControl, {
                            label: __('Notice style'), value: attributes.tone,
                            options: [
                                { label: __('Information'), value: 'info' },
                                { label: __('Success'), value: 'success' },
                                { label: __('Warning'), value: 'warning' }
                            ],
                            onChange: (tone) => setAttributes({ tone })
                        })
                    )
                ),
                el('aside', props, noticeContent(attributes))
            );
        },
        save: function Save({ attributes }) {
            const props = useBlockProps.save({ className: noticeClass(attributes.tone) });
            return el('aside', props, noticeContent(attributes));
        }
    });
})(wp.blocks, wp.element, wp.blockEditor, wp.components, wp.i18n);
