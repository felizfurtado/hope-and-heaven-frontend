// The design uses router links. This app keeps its page in the address, so a
// plain anchor is enough (it fires "popstate", which App.jsx listens to).
export default function Link({ to, children, ...rest }) {
  return <a href={`#${to}`} {...rest}>{children}</a>;
}
