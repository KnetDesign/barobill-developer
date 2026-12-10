/**
 * Figma(html.to.design) 전환용 식별 속성.
 * 렌더된 각 컴포넌트의 루트 요소에 data-component="UButton" 같은 이름을 붙인다.
 * - Nuxt UI 컴포넌트: U 접두사(UButton, UPageCard …)
 * - 바로빌 조합 컴포넌트: Bb*, 그래픽: Graphic*, 섹션: Home*, 사이트 공통: App*
 */
const OWN = /^(Bb|Graphic|Home|Product|Sub|App)[A-Z]/
// @nuxt/ui 4.13 runtime/components 목록 (버전 올리면 갱신)
const NUXT_UI = new Set(['Accordion', 'Alert', 'App', 'AuthForm', 'Avatar', 'AvatarGroup', 'Badge', 'Banner', 'BlogPost', 'BlogPosts', 'Breadcrumb', 'Button', 'Calendar', 'Card', 'Carousel', 'ChangelogVersion', 'ChangelogVersions', 'Chart', 'ChatAttachment', 'ChatMessage', 'ChatMessages', 'ChatPalette', 'ChatPrompt', 'ChatPromptSubmit', 'ChatReasoning', 'ChatShimmer', 'ChatTool', 'Checkbox', 'CheckboxGroup', 'Chip', 'Collapsible', 'ColorPicker', 'CommandPalette', 'Container', 'ContextMenu', 'ContextMenuContent', 'DashboardGroup', 'DashboardNavbar', 'DashboardPanel', 'DashboardResizeHandle', 'DashboardSearch', 'DashboardSearchButton', 'DashboardSidebar', 'DashboardSidebarCollapse', 'DashboardSidebarToggle', 'DashboardToolbar', 'Drawer', 'DropdownMenu', 'DropdownMenuContent', 'Editor', 'EditorDragHandle', 'EditorEmojiMenu', 'EditorMentionMenu', 'EditorSuggestionMenu', 'EditorToolbar', 'Empty', 'Error', 'FieldGroup', 'FileUpload', 'Footer', 'FooterColumns', 'Form', 'FormField', 'Header', 'Icon', 'Input', 'InputDate', 'InputMenu', 'InputNumber', 'InputRating', 'InputTags', 'InputTime', 'Kbd', 'Link', 'LinkBase', 'Listbox', 'Main', 'Marquee', 'Modal', 'NavigationMenu', 'OverlayProvider', 'Page', 'PageAnchors', 'PageAside', 'PageBody', 'PageCTA', 'PageCard', 'PageColumns', 'PageFeature', 'PageGrid', 'PageHeader', 'PageHero', 'PageLinks', 'PageList', 'PageLogos', 'PageSection', 'Pagination', 'PinInput', 'Popover', 'PricingPlan', 'PricingPlans', 'PricingTable', 'Progress', 'ProgressGroup', 'RadioGroup', 'ScrollArea', 'Select', 'SelectMenu', 'Separator', 'Sidebar', 'Skeleton', 'Slideover', 'Slider', 'Splitter', 'Stepper', 'Switch', 'Table', 'Tabs', 'Textarea', 'Theme', 'Timeline', 'Toast', 'Toaster', 'Toggle', 'ToggleGroup', 'Tooltip', 'Tree', 'User'])
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.mixin({
    mounted() {
      const el = this.$el as HTMLElement | undefined
      if (!el || el.nodeType !== 1) return
      const name: string | undefined = this.$options.name || this.$options.__name
      if (!name) return
      const label = OWN.test(name) ? name : NUXT_UI.has(name) ? `U${name}` : ''
      if (!label || el.dataset.component) return
      el.dataset.component = label
    }
  })
})
