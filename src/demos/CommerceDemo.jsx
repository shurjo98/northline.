import { useEffect, useRef, useState } from 'react'
import {
  Activity, ArrowRight, BarChart3, Check, CheckCircle2, Clock3,
  Globe as Facebook, Camera as Instagram, Briefcase as Linkedin,
  Package, Send, ShoppingCart, Users, X, ArrowUpRight,
} from 'lucide-react'
import DemoGuide from './DemoGuide'

const channels = [
  { id: 'instagram', name: 'Instagram', handle: '@fieldandform', Icon: Instagram },
  { id: 'facebook', name: 'Facebook', handle: 'Field & Form', Icon: Facebook },
  { id: 'tiktok', name: 'TikTok', handle: '@fieldandform', Icon: Activity },
  { id: 'linkedin', name: 'LinkedIn', handle: 'Field & Form Studio', Icon: Linkedin },
]

const baseOrders = [
  { id: '#FF-2841', customer: 'Olivia Chen', item: 'Arc Desk Lamp', total: '$124.00', status: 'Fulfilled', channel: 'Instagram', date: 'Today, 10:42' },
  { id: '#FF-2840', customer: 'Noah Williams', item: 'Studio Headphones', total: '$189.00', status: 'Processing', channel: 'Direct', date: 'Today, 09:18' },
  { id: '#FF-2839', customer: 'Amara Okafor', item: 'Field Backpack', total: '$96.00', status: 'Fulfilled', channel: 'Facebook', date: 'Yesterday' },
  { id: '#FF-2838', customer: 'Theo Martin', item: 'Minimal Watch', total: '$215.00', status: 'Fulfilled', channel: 'TikTok', date: 'Yesterday' },
]

// The sale that arrives after the visitor publishes their post.
const saleFromPost = { id: '#FF-2842', customer: 'Maya Rahman', item: 'Arc Desk Lamp', total: '$124.00', status: 'Processing', channel: 'Instagram', date: 'Just now', isNew: true }

const revenueBars = [32, 43, 38, 56, 49, 65, 58, 76, 68, 84, 72, 96]
const defaultPost = 'A little more room for the things that make every day feel considered. Meet the Arc Desk Lamp — designed to make space for better ideas.'

const guideSteps = [
  { label: 'Open “Create a post”', hint: 'Click “Create a post” on the left. You’ll write one post for every social account.' },
  { label: 'Publish it everywhere', hint: 'Click “Publish everywhere”. Watch it go out to each account on the right.' },
  { label: 'See the sale it brings in', hint: 'Click “See the new order”. The post has just sold a lamp.' },
]

export default function CommerceDemo({ compact = false }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [postText, setPostText] = useState(defaultPost)
  const [selectedChannels, setSelectedChannels] = useState(channels.map((channel) => channel.id))
  const [publishStates, setPublishStates] = useState({})
  const [lastPublishedCount, setLastPublishedCount] = useState(0)
  const [imageAttached, setImageAttached] = useState(true)
  const [publishing, setPublishing] = useState(false)
  const [published, setPublished] = useState(false)
  const [openedComposer, setOpenedComposer] = useState(false)
  const [sawSale, setSawSale] = useState(false)
  const [orderFilter, setOrderFilter] = useState('All orders')
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), [])

  const orders = published ? [saleFromPost, ...baseOrders] : baseOrders
  const done = [openedComposer, published, sawSale]
  const current = done.findIndex((value) => !value)

  const goTo = (tab) => {
    setActiveTab(tab)
    if (tab === 'publish') setOpenedComposer(true)
    if (published && tab !== 'publish') setSawSale(true)
  }

  const reset = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    setActiveTab('overview'); setPostText(defaultPost); setSelectedChannels(channels.map((c) => c.id))
    setPublishStates({}); setLastPublishedCount(0); setImageAttached(true); setPublishing(false)
    setPublished(false); setOpenedComposer(false); setSawSale(false); setOrderFilter('All orders')
  }

  const toggleChannel = (id) => {
    setSelectedChannels((list) => list.includes(id) ? list.filter((item) => item !== id) : [...list, id])
  }

  const publishPost = () => {
    if (!postText.trim() || selectedChannels.length === 0 || publishing) return
    timers.current.forEach((timer) => window.clearTimeout(timer))
    setPublishing(true)
    setPublished(false)
    setPublishStates(Object.fromEntries(selectedChannels.map((id) => [id, 'queued'])))
    selectedChannels.forEach((id, index) => {
      const timer = window.setTimeout(() => {
        setPublishStates((list) => ({ ...list, [id]: 'published' }))
        if (index === selectedChannels.length - 1) {
          setPublishing(false)
          setPublished(true)
          setLastPublishedCount(selectedChannels.length)
        }
      }, 650 + index * 460)
      timers.current.push(timer)
    })
  }

  const hint = (stepIndex) => (current === stepIndex ? 'demo-hint' : '')
  const filteredOrders = orders.filter((order) => orderFilter === 'All orders' || order.status === orderFilter)
  const extra = published ? 124 : 0

  const headings = {
    overview: ['Good morning, Alex.', 'Here’s how your shop is doing this month.'],
    publish: ['One post. Every channel.', 'Write it once and send it to all your social accounts.'],
    orders: ['Your orders.', 'Every sale from every channel, in one list.'],
  }

  return (
    <div className={`commerce-ops ${compact ? 'is-compact' : ''}`}>
      <DemoGuide role="Alex, owner of a small online home-goods shop." steps={guideSteps} done={done} onReset={reset} />

      <div className="ops-topbar">
        <div className="ops-brand"><span className="ops-brand-mark">f.</span><div><strong>field & form</strong><small>SHOP DASHBOARD</small></div></div>
        <div className="ops-topbar-right"><span className="ops-connection"><i /> 4 social accounts connected</span><div className="ops-avatar">AM</div></div>
      </div>

      <div className="ops-workspace">
        <aside className="ops-sidebar">
          <span className="ops-side-label">MENU</span>
          <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => goTo('overview')}><BarChart3 size={15} /> Sales overview</button>
          <button className={`${activeTab === 'publish' ? 'active' : ''} ${activeTab !== 'publish' ? hint(0) : ''}`} onClick={() => goTo('publish')}><Send size={15} /> Create a post</button>
          <button className={`${activeTab === 'orders' ? 'active' : ''} ${activeTab === 'publish' && !published ? '' : hint(2)}`} onClick={() => goTo('orders')}><ShoppingCart size={15} /> Orders {published && <span className="ops-side-new">1 new</span>}</button>
          <div className="ops-side-divider" />
          <span className="ops-side-label">POSTS GO TO</span>
          {channels.map(({ id, name, Icon }) => <div className="ops-connected-channel" key={id}><Icon size={14} /><span>{name}</span><i /></div>)}
        </aside>

        <main className="ops-main">
          <div className="ops-page-heading">
            <div><h3>{headings[activeTab][0]}</h3><p>{headings[activeTab][1]}</p></div>
            {activeTab === 'overview' && <span className="ops-date-label"><Clock3 size={13} /> Last 30 days</span>}
          </div>

          {activeTab === 'overview' && (
            <>
              <div className="ops-metric-grid">
                <Metric label="Total sales" value={`$${(48290 + extra).toLocaleString('en-US')}`} change="12.8%" Icon={ShoppingCart} />
                <Metric label="Orders" value={published ? '287' : '286'} change="8.2%" Icon={Package} />
                <Metric label="Visitors who buy" value="3.84%" change="0.6%" Icon={Users} />
                <Metric label="Average order" value="$168.85" change="4.1%" Icon={BarChart3} />
              </div>

              <div className="ops-dashboard-grid">
                <section className="ops-panel ops-revenue-panel">
                  <div className="ops-panel-heading"><div><span className="ops-panel-kicker">SALES PER WEEK</span><h4>Sales are growing</h4></div></div>
                  <div className="ops-chart"><div className="ops-chart-y"><span>$6k</span><span>$4k</span><span>$2k</span><span>$0</span></div><div className="ops-bars">{revenueBars.map((height, index) => <div className="ops-bar-wrap" key={index}><span className="ops-bar" style={{ height: `${height}%` }} /></div>)}</div></div>
                  <div className="ops-chart-x"><span>Oct 25</span><span>Nov 01</span><span>Nov 08</span><span>Nov 15</span><span>Nov 23</span></div>
                </section>
                <section className="ops-panel ops-channel-panel">
                  <div className="ops-panel-heading"><div><span className="ops-panel-kicker">SALES BY CHANNEL</span><h4>Where your buyers come from</h4></div></div>
                  <div className="ops-channel-list">
                    <ChannelShare Icon={Instagram} name="Instagram" percent={38} amount={`$${(18350 + extra).toLocaleString('en-US')}`} />
                    <ChannelShare Icon={Facebook} name="Facebook" percent={29} amount="$14,003" />
                    <ChannelShare Icon={Activity} name="TikTok" percent={21} amount="$10,141" />
                    <ChannelShare Icon={ShoppingCart} name="Your website" percent={12} amount="$5,796" />
                  </div>
                </section>
              </div>

              <section className="ops-panel ops-recent-panel">
                <div className="ops-panel-heading"><div><span className="ops-panel-kicker">LATEST ORDERS</span><h4>Who bought what</h4></div><button className="ops-inline-link" onClick={() => goTo('orders')}>See all orders <ArrowRight size={13} /></button></div>
                <OrderTable rows={orders.slice(0, 3)} />
              </section>
              {!published && <section className="ops-publish-nudge"><div className="ops-publish-nudge-icon"><Send size={17} /></div><div><strong>Want more sales?</strong><p>Post a product to Instagram, Facebook, TikTok and LinkedIn in one go.</p></div><button className={hint(0)} onClick={() => goTo('publish')}>Create a post <ArrowRight size={14} /></button></section>}
            </>
          )}

          {activeTab === 'publish' && (
            <div className="ops-publish-layout">
              <section className="ops-panel ops-composer-panel">
                <label className="ops-step-title" htmlFor="commerce-post"><span>1</span> Write your post</label>
                <textarea id="commerce-post" className="ops-post-textarea" value={postText} onChange={(event) => setPostText(event.target.value)} placeholder="Tell your customers what’s new…" />
                {imageAttached && <div className="ops-post-media"><img src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=480&q=80" alt="Arc desk lamp product" /><div><strong>Arc Desk Lamp</strong><small>Product photo attached</small></div><button aria-label="Remove photo" onClick={() => setImageAttached(false)}><X size={14} /></button></div>}

                <div className="ops-select-channels">
                  <div className="ops-select-heading"><p className="ops-step-title"><span>2</span> Choose where to post</p><button onClick={() => setSelectedChannels(selectedChannels.length === channels.length ? [] : channels.map((channel) => channel.id))}>{selectedChannels.length === channels.length ? 'Clear all' : 'Select all'}</button></div>
                  <div className="ops-channel-checks">{channels.map(({ id, name, handle, Icon }) => <button key={id} className={`ops-channel-check ${selectedChannels.includes(id) ? 'selected' : ''}`} onClick={() => toggleChannel(id)} aria-pressed={selectedChannels.includes(id)}><span className="ops-channel-check-icon"><Icon size={16} /></span><span><strong>{name}</strong><small>{handle}</small></span><span className="ops-checkbox">{selectedChannels.includes(id) && <Check size={11} />}</span></button>)}</div>
                </div>

                <div className="ops-publish-actions">
                  <p className="ops-step-title"><span>3</span> Send it</p>
                  <button className={`ops-primary-button ${hint(1)}`} onClick={publishPost} disabled={!postText.trim() || selectedChannels.length === 0 || publishing}>{publishing ? 'Publishing…' : `Publish everywhere (${selectedChannels.length})`} <Send size={14} /></button>
                </div>
                {selectedChannels.length === 0 && <p className="ops-help-text">Pick at least one account above.</p>}
                {published && !publishing && <div className="ops-publish-success"><CheckCircle2 size={18} /><span><strong>Posted to {lastPublishedCount} account{lastPublishedCount === 1 ? '' : 's'}.</strong> A customer just bought the lamp from your Instagram post.</span><button className={hint(2)} onClick={() => goTo('orders')}>See the new order <ArrowRight size={13} /></button></div>}
              </section>
              <aside className="ops-publish-aside">
                <section className="ops-panel ops-distribution-panel"><div className="ops-panel-heading"><div><span className="ops-panel-kicker">STATUS</span><h4>Where your post is going</h4></div></div><div className="ops-distribution-list">{channels.filter((channel) => selectedChannels.includes(channel.id)).map(({ id, name, Icon }) => <div className="ops-distribution-row" key={id}><Icon size={15} /><span>{name}</span><strong className={publishStates[id] || ''}>{publishStates[id] === 'published' ? 'Posted' : publishStates[id] === 'queued' ? 'Sending…' : 'Waiting'}</strong>{publishStates[id] === 'published' ? <CheckCircle2 size={14} /> : <span className="ops-ready-dot" />}</div>)}{selectedChannels.length === 0 && <p className="ops-help-text">No accounts selected.</p>}</div></section>
                <section className="ops-panel ops-preview-panel"><div className="ops-panel-heading"><div><span className="ops-panel-kicker">PREVIEW</span><h4>How it will look</h4></div></div><div className="ops-social-preview"><div className="ops-preview-account"><span className="ops-avatar">FF</span><div><strong>fieldandform</strong></div></div>{imageAttached ? <img src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=720&q=80" alt="Arc desk lamp" /> : <div className="ops-preview-no-image">Text-only post</div>}<p>{postText}</p></div></section>
              </aside>
            </div>
          )}

          {activeTab === 'orders' && (
            <section className="ops-panel ops-orders-panel"><div className="ops-panel-heading"><div><span className="ops-panel-kicker">ALL ORDERS</span><h4>{published ? 287 : 286} orders this month</h4></div><label className="ops-filter">Show <select value={orderFilter} onChange={(event) => setOrderFilter(event.target.value)}><option>All orders</option><option>Fulfilled</option><option>Processing</option></select></label></div><OrderTable rows={filteredOrders} /><p className="ops-table-note">Showing the most recent orders. “Processing” means it hasn’t shipped yet.</p></section>
          )}
        </main>
      </div>
    </div>
  )
}

function Metric({ label, value, change, Icon }) {
  return <div className="ops-metric-card"><div className="ops-metric-top"><span>{label}</span><Icon size={15} /></div><strong>{value}</strong><div className="ops-metric-foot"><span className="ops-positive"><ArrowUpRight size={12} /> {change}</span><small>vs. last month</small></div></div>
}

function ChannelShare({ Icon, name, percent, amount }) {
  return <div className="ops-channel-share"><div className="ops-channel-share-head"><span><Icon size={14} /> {name}</span><strong>{amount}</strong></div><div className="ops-share-track"><span style={{ width: `${percent}%` }} /></div></div>
}

function OrderTable({ rows }) {
  return <div className="ops-table-wrap"><table className="ops-table"><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>PRODUCT</th><th>CAME FROM</th><th>TOTAL</th><th>STATUS</th></tr></thead><tbody>{rows.map((order) => <tr key={order.id} className={order.isNew ? 'is-new' : ''}><td><strong>{order.id}</strong><small>{order.date}</small></td><td>{order.customer}{order.isNew && <span className="ops-new-tag">NEW · from your post</span>}</td><td>{order.item}</td><td>{order.channel}</td><td><strong>{order.total}</strong></td><td><span className={`ops-order-status ${order.status.toLowerCase()}`}>{order.status}</span></td></tr>)}</tbody></table>{rows.length === 0 && <div className="ops-no-orders">No orders in this category.</div>}</div>
}
