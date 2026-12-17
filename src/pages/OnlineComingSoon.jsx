import Seo from '../components/Seo'
import Footer from '../components/Footer'
import '../styles/online-coming-soon.css'

export default function OnlineComingSoon() {
  return <div className="site-layout">
    <Seo
      title="Angadi 360 Online — Coming Soon"
      description="Angadi 360 Online is coming soon. Available in just a few days!"
      path="/angadi-360-online"
    />
    <main className="online-coming-soon" aria-labelledby="online-coming-soon-title">
      <header className="online-coming-soon__heading">
        <h1 id="online-coming-soon-title">🚀 ANGADI 360 ONLINE — COMING SOON!</h1>
        <p>🔥 AVAILABLE IN JUST A FEW DAYS!</p>
      </header>
      <figure className="online-coming-soon__preview">
        <img
          src="/images/angadi-360-online-preview.png"
          alt="Preview of the upcoming Angadi 360 Online login screen with the Angadi logo and billing workspace."
          width="825"
          height="762"
        />
        <figcaption>Preview of Angadi 360 Online</figcaption>
      </figure>
    </main>
    <Footer />
  </div>
}
