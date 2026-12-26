// "$app/state" of SvelteKit, for the components that read page.data. The shell
// fills it before it renders anything else, and one engine renders one page at a
// time, so a page never sees the data of another.
export const page = { data: {} };
