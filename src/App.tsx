import { portfolio } from './data/portfolio'

export default function App() {
  return (
    <>
      <title>{portfolio.identity.fullName}</title>
      <meta name="description" content={portfolio.identity.tagline} />
    </>
  )
}
