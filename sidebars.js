// @ts-check
const outlines = {guides: require('./src/data/guides-outline.json'), ...require('./src/data/section-outlines.json')};
const written = (id) => outlines[id].groups.flatMap((group) => group.chapters)
  .filter((chapter) => chapter.contentStatus === 'written').map((chapter) => chapter.currentDoc);
const section = (id, label, extra = []) => ({
  type: 'category', label, collapsed: false, collapsible: false,
  customProps: {section: id, outlineReview: true},
  items: [...new Set([...extra, ...written(id)])],
});
/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {tutorialSidebar: [
  section('guides', 'Guides', ['intro', 'settings/overview']),
  section('workflows', 'Workflows'),
  section('tools', 'Explore tools'),
  section('skills', 'Skills'),
  section('specialists', 'Specialists'),
  section('reference', 'Reference', ['reference/index', 'reference/control-index',
    'reference/example-data', 'reference/connector-operations',
    'changelog/v1.4.5', 'changelog/v1.4.4', 'changelog/v1.4.3', 'changelog/v1.4.2', 'changelog/v1.4.1', 'changelog/v1.4.0', 'changelog/v1.3.5', 'changelog/v1.3.4', 'changelog/v1.3.3', 'changelog/v1.3.2', 'changelog/v1.3.1', 'changelog/v1.3.0', 'changelog/v1.2.2', 'changelog/v1.2.1', 'changelog/v1.2.0', 'changelog/v1.1.0', 'changelog/v1.0.8', 'changelog/v1.0.7', 'changelog/v1.0.6', 'changelog/v1.0.5', 'changelog/v1.0.4', 'changelog/v1.0.3', 'changelog/v1.0.2', 'changelog/v1.0.1', 'changelog/v1.0.0', 'changelog/v0.37.2', 'changelog/v0.37.1', 'changelog/v0.37.0', 'changelog/v0.36.0', 'changelog/v0.35.1', 'changelog/v0.35.0', 'changelog/v0.34.1', 'changelog/v0.34.0', 'changelog/v0.33.3', 'changelog/v0.33.2', 'changelog/v0.33.1', 'changelog/v0.33.0', 'changelog/v0.32.0', 'changelog/v0.31.1', 'changelog/v0.31.0', 'changelog/v0.30.2', 'changelog/v0.30.1', 'changelog/v0.30.0', 'changelog/v0.29.0', 'changelog/v0.28.0', 'changelog/v0.27.0', 'changelog/v0.26.0', 'changelog/v0.25.1']),
]};
export default sidebars;
