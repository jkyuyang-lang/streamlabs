import React, { useState } from 'react'
import {
  Button,
  Card,
  Avatar,
  Badge,
  Input,
  Toggle,
  Slider,
  IconButton,
  SegmentedControl,
  ProgressBar,
  Chip,
  Tooltip,
  ResizeHandle,
  DragHandle,
  DropZone,
} from '../components'

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body, #root { height: 100%; }
  body {
    font-family: var(--cf-font-sans);
    background: var(--cf-bg-primary);
    color: var(--cf-text-primary);
    font-size: var(--cf-text-md);
    line-height: var(--cf-leading-normal);
    -webkit-font-smoothing: antialiased;
  }
  ::selection { background: var(--cf-accent-primary); color: #09090D; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--cf-border-subtle); border-radius: 3px; }
  input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 12px; height: 12px;
    border-radius: 50%;
    background: var(--cf-accent-primary);
    cursor: pointer;
    box-shadow: var(--cf-shadow-glow-soft);
  }
  .cf-spinner {
    width: 14px; height: 14px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: cf-spin 0.6s linear infinite;
  }
  @keyframes cf-spin { to { transform: rotate(360deg); } }
  @keyframes cf-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
  @keyframes cf-glow {
    0%, 100% { box-shadow: 0 0 24px rgba(128,245,210,0.20); }
    50% { box-shadow: 0 0 32px rgba(128,245,210,0.40); }
  }
`

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/><path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
)
const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 2L14 8L4 14V2Z" fill="currentColor"/></svg>
)
const HeartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 14S1 9.5 1 5.5C1 3.01 3.01 1 5.5 1C6.74 1 7.85 1.58 8 2.09C8.15 1.58 9.26 1 10.5 1C12.99 1 15 3.01 15 5.5C15 9.5 8 14 8 14Z" stroke="currentColor" strokeWidth="1.5" fill="none"/></svg>
)
const SettingsIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.5"/><path d="M8 1V3M8 13V15M1 8H3M13 8H15M2.93 2.93L4.34 4.34M11.66 11.66L13.07 13.07M2.93 13.07L4.34 11.66M11.66 4.34L13.07 2.93" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
)

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section style={{
    marginBottom: 'var(--cf-space-24)',
  }}>
    <h2 style={{
      fontSize: 'var(--cf-text-xs)',
      fontWeight: 'var(--cf-weight-semibold)',
      color: 'var(--cf-text-muted)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--cf-tracking-widest)',
      marginBottom: 'var(--cf-space-8)',
      paddingBottom: 'var(--cf-space-4)',
      borderBottom: '1px solid var(--cf-border-subtle)',
    }}>
      {title}
    </h2>
    {children}
  </section>
)

const Row: React.FC<{ gap?: number; wrap?: boolean; align?: string; children: React.ReactNode }> = ({
  gap = 8, wrap = true, align = 'center', children
}) => (
  <div style={{
    display: 'flex',
    flexWrap: wrap ? 'wrap' : 'nowrap',
    gap,
    alignItems: align as any,
    marginBottom: 'var(--cf-space-6)',
  }}>
    {children}
  </div>
)

const ColorSwatch: React.FC<{ color: string; name: string }> = ({ color, name }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
    <div style={{
      width: 48, height: 48,
      borderRadius: 'var(--cf-radius-md)',
      background: color,
      border: '1px solid var(--cf-border-subtle)',
      boxShadow: 'var(--cf-shadow-sm)',
    }} />
    <span style={{ fontSize: 'var(--cf-text-2xs)', color: 'var(--cf-text-muted)', textAlign: 'center' }}>{name}</span>
  </div>
)

export const App: React.FC = () => {
  const [toggleA, setToggleA] = useState(true)
  const [toggleB, setToggleB] = useState(false)
  const [segment, setSegment] = useState('9:16')
  const [progress, setProgress] = useState(67)

  return (
    <>
      <style>{css}</style>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: 'var(--cf-space-20) var(--cf-space-16)',
      }}>
        {/* Header */}
        <div style={{
          marginBottom: 'var(--cf-space-24)',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--cf-space-5)', marginBottom: 'var(--cf-space-4)' }}>
              <div style={{
                width: 40, height: 40,
                borderRadius: 'var(--cf-radius-lg)',
                background: 'var(--cf-gradient-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
                  <path d="M8 10L14 6L20 10V18L14 22L8 18V10Z" stroke="#09090D" strokeWidth="1.5" fill="none"/>
                  <circle cx="14" cy="14" r="3" fill="#09090D"/>
                </svg>
              </div>
              <h1 style={{
                fontSize: 'var(--cf-text-3xl)',
                fontWeight: 'var(--cf-weight-bold)',
                letterSpacing: 'var(--cf-tracking-tight)',
              }}>
                ClipFlow AI
              </h1>
              <Badge variant="gradient" size="md">Design System v1.0</Badge>
            </div>
            <p style={{ color: 'var(--cf-text-secondary)', fontSize: 'var(--cf-text-base)', maxWidth: 500 }}>
              Component library and design tokens for the AI-powered short-form video editor.
              Streamlabs branded. Built for Figma variable sync and 1:1 code-to-design parity.
            </p>
          </div>
        </div>

        {/* Colors */}
        <Section title="Color Primitives">
          <p style={{ color: 'var(--cf-text-secondary)', fontSize: 'var(--cf-text-sm)', marginBottom: 'var(--cf-space-8)' }}>
            Neutral dark palette with Streamlabs mint green accent.
          </p>
          <div style={{ marginBottom: 'var(--cf-space-8)' }}>
            <span style={{ fontSize: 'var(--cf-text-xs)', color: 'var(--cf-text-muted)', marginBottom: 4, display: 'block' }}>Neutral</span>
            <Row gap={6}>
              {['#E8E8EA','#B9B9BD','#8A8A90','#5B5B63','#3D3D44','#2A2A30','#1E1E26','#17171D','#101014','#09090D','#050508'].map((c, i) =>
                <ColorSwatch key={c} color={c} name={`${[50,100,200,300,400,500,600,700,800,900,950][i]}`} />
              )}
            </Row>
          </div>
          <div style={{ marginBottom: 'var(--cf-space-8)' }}>
            <span style={{ fontSize: 'var(--cf-text-xs)', color: 'var(--cf-text-muted)', marginBottom: 4, display: 'block' }}>Mint</span>
            <Row gap={6}>
              {['#EDFDF7','#C8F9E8','#A5F8E0','#80F5D2','#5AE8BE','#31C3A2','#1FA88A','#128079','#0A5C57','#053D39'].map((c, i) =>
                <ColorSwatch key={c} color={c} name={`${[50,100,200,300,400,500,600,700,800,900][i]}`} />
              )}
            </Row>
          </div>
          <div>
            <span style={{ fontSize: 'var(--cf-text-xs)', color: 'var(--cf-text-muted)', marginBottom: 4, display: 'block' }}>Gradients</span>
            <Row gap={12}>
              <div style={{ width: 120, height: 48, borderRadius: 'var(--cf-radius-md)', background: 'var(--cf-gradient-primary)' }} />
              <div style={{ width: 120, height: 48, borderRadius: 'var(--cf-radius-md)', background: 'var(--cf-gradient-warm)' }} />
              <div style={{ width: 120, height: 48, borderRadius: 'var(--cf-radius-md)', background: 'var(--cf-gradient-surface)' }} />
              <div style={{ width: 120, height: 48, borderRadius: 'var(--cf-radius-md)', background: 'var(--cf-gradient-glow)', border: '1px solid var(--cf-border-subtle)' }} />
            </Row>
          </div>
        </Section>

        {/* Typography */}
        <Section title="Typography">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--cf-space-4)' }}>
            <div style={{ fontSize: 'var(--cf-text-5xl)', fontWeight: 'var(--cf-weight-bold)', letterSpacing: 'var(--cf-tracking-tighter)' }}>Display 48px</div>
            <div style={{ fontSize: 'var(--cf-text-4xl)', fontWeight: 'var(--cf-weight-bold)', letterSpacing: 'var(--cf-tracking-tight)' }}>Heading 36px</div>
            <div style={{ fontSize: 'var(--cf-text-3xl)', fontWeight: 'var(--cf-weight-semibold)' }}>Title 28px</div>
            <div style={{ fontSize: 'var(--cf-text-2xl)', fontWeight: 'var(--cf-weight-semibold)' }}>Subtitle 22px</div>
            <div style={{ fontSize: 'var(--cf-text-xl)', fontWeight: 'var(--cf-weight-medium)' }}>Large 18px</div>
            <div style={{ fontSize: 'var(--cf-text-lg)', fontWeight: 'var(--cf-weight-medium)' }}>Body Large 16px</div>
            <div style={{ fontSize: 'var(--cf-text-base)', color: 'var(--cf-text-secondary)' }}>Body 14px - Default body text</div>
            <div style={{ fontSize: 'var(--cf-text-sm)', color: 'var(--cf-text-secondary)' }}>Small 12px - Captions and labels</div>
            <div style={{ fontSize: 'var(--cf-text-xs)', color: 'var(--cf-text-muted)', textTransform: 'uppercase', letterSpacing: 'var(--cf-tracking-widest)', fontWeight: 'var(--cf-weight-semibold)' }}>
              OVERLINE 11px - Section headers
            </div>
            <div style={{ fontSize: 'var(--cf-text-sm)', fontFamily: 'var(--cf-font-mono)', color: 'var(--cf-text-muted)' }}>Mono 12px - Timecodes &amp; data</div>
          </div>
        </Section>

        {/* Buttons */}
        <Section title="Buttons">
          <Row gap={12}>
            <Button variant="primary">Primary</Button>
            <Button variant="gradient">Gradient</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </Row>
          <Row gap={12}>
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="md">Medium</Button>
            <Button variant="primary" size="lg">Large</Button>
          </Row>
          <Row gap={12}>
            <Button variant="primary" icon={<PlayIcon />}>Play Video</Button>
            <Button variant="gradient" icon={<HeartIcon />}>Follow</Button>
            <Button variant="primary" loading>Processing...</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </Row>
          <Row gap={12}>
            <Button variant="gradient" fullWidth>Export Video</Button>
          </Row>
        </Section>

        {/* Icon Buttons */}
        <Section title="Icon Buttons">
          <Row gap={8}>
            <Tooltip content="Search"><IconButton variant="ghost"><SearchIcon /></IconButton></Tooltip>
            <Tooltip content="Play"><IconButton variant="default"><PlayIcon /></IconButton></Tooltip>
            <Tooltip content="Favorite"><IconButton variant="accent"><HeartIcon /></IconButton></Tooltip>
            <Tooltip content="Settings"><IconButton variant="glass"><SettingsIcon /></IconButton></Tooltip>
            <IconButton variant="ghost" active><HeartIcon /></IconButton>
            <IconButton variant="ghost" badge={3}><HeartIcon /></IconButton>
          </Row>
          <Row gap={8}>
            <IconButton variant="default" size="sm"><PlayIcon /></IconButton>
            <IconButton variant="default" size="md"><PlayIcon /></IconButton>
            <IconButton variant="default" size="lg"><PlayIcon /></IconButton>
          </Row>
        </Section>

        {/* Cards */}
        <Section title="Cards">
          <Row gap={16} align="stretch">
            <Card variant="default" padding="lg" style={{ flex: 1, maxWidth: 260 }}>
              <h3 style={{ fontSize: 'var(--cf-text-lg)', marginBottom: 'var(--cf-space-3)' }}>Default Card</h3>
              <p style={{ fontSize: 'var(--cf-text-sm)', color: 'var(--cf-text-secondary)' }}>
                Standard surface with subtle border. Used for content grouping.
              </p>
            </Card>
            <Card variant="elevated" padding="lg" style={{ flex: 1, maxWidth: 260 }}>
              <h3 style={{ fontSize: 'var(--cf-text-lg)', marginBottom: 'var(--cf-space-3)' }}>Elevated Card</h3>
              <p style={{ fontSize: 'var(--cf-text-sm)', color: 'var(--cf-text-secondary)' }}>
                Raised surface with shadow. Used for modals and popovers.
              </p>
            </Card>
            <Card variant="glass" padding="lg" style={{ flex: 1, maxWidth: 260 }}>
              <h3 style={{ fontSize: 'var(--cf-text-lg)', marginBottom: 'var(--cf-space-3)' }}>Glass Card</h3>
              <p style={{ fontSize: 'var(--cf-text-sm)', color: 'var(--cf-text-secondary)' }}>
                Frosted glass effect. Used for overlays on media.
              </p>
            </Card>
            <Card variant="outlined" padding="lg" interactive glow style={{ flex: 1, maxWidth: 260 }}>
              <h3 style={{ fontSize: 'var(--cf-text-lg)', marginBottom: 'var(--cf-space-3)' }}>Interactive Glow</h3>
              <p style={{ fontSize: 'var(--cf-text-sm)', color: 'var(--cf-text-secondary)' }}>
                Outlined with accent glow. Used for selected states.
              </p>
            </Card>
          </Row>
        </Section>

        {/* Avatars */}
        <Section title="Avatars">
          <Row gap={16}>
            <Avatar variant="initials" initials="JK" size="xs" />
            <Avatar variant="initials" initials="JK" size="sm" />
            <Avatar variant="initials" initials="JK" size="md" />
            <Avatar variant="initials" initials="JK" size="lg" ring ringColor="accent" />
            <Avatar variant="initials" initials="JK" size="xl" ring ringColor="gradient" />
          </Row>
          <Row gap={16}>
            <Avatar variant="initials" initials="PS" size="md" status="online" />
            <Avatar variant="initials" initials="AB" size="md" status="busy" />
            <Avatar variant="initials" initials="CD" size="md" status="away" />
            <Avatar variant="initials" initials="EF" size="md" status="offline" />
          </Row>
        </Section>

        {/* Badges */}
        <Section title="Badges">
          <Row gap={8}>
            <Badge variant="default">Default</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="success" dot>Online</Badge>
            <Badge variant="warning" dot>Processing</Badge>
            <Badge variant="error" dot>Error</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="gradient">AI Pick</Badge>
          </Row>
        </Section>

        {/* Chips */}
        <Section title="Chips & Tags">
          <Row gap={8}>
            <Chip variant="default">#beach</Chip>
            <Chip variant="accent">#travel</Chip>
            <Chip variant="outline">#sunset</Chip>
            <Chip variant="gradient">#trending</Chip>
            <Chip variant="accent" selected>Selected</Chip>
            <Chip variant="default" removable onRemove={() => {}}>Removable</Chip>
          </Row>
        </Section>

        {/* Inputs */}
        <Section title="Inputs">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--cf-space-8)' }}>
            <Input label="Project Name" placeholder="Enter project name..." />
            <Input label="Search" placeholder="Search clips..." icon={<SearchIcon />} />
            <Input label="With Error" placeholder="Invalid input" error="This field is required" />
          </div>
        </Section>

        {/* Controls */}
        <Section title="Controls">
          <Row gap={24}>
            <Toggle checked={toggleA} onChange={setToggleA} label="Remove background noise" />
            <Toggle checked={toggleB} onChange={setToggleB} label="Beat-sync cuts" />
            <Toggle size="sm" label="Small toggle" />
            <Toggle disabled label="Disabled" />
          </Row>
          <div style={{ maxWidth: 400, marginTop: 'var(--cf-space-6)' }}>
            <Slider label="Volume" defaultValue={70} />
            <div style={{ height: 'var(--cf-space-4)' }} />
            <Slider label="Intensity" defaultValue={45} />
          </div>
        </Section>

        {/* Segmented Control */}
        <Section title="Segmented Controls">
          <Row gap={16}>
            <SegmentedControl
              options={[
                { value: '9:16', label: '9:16' },
                { value: '1:1', label: '1:1' },
                { value: '16:9', label: '16:9' },
              ]}
              value={segment}
              onChange={setSegment}
            />
            <SegmentedControl
              size="sm"
              options={[
                { value: 'cut', label: 'Cut' },
                { value: 'fade', label: 'Fade' },
                { value: 'swipe', label: 'Swipe' },
                { value: 'zoom', label: 'Zoom' },
              ]}
              defaultValue="cut"
            />
          </Row>
        </Section>

        {/* Progress */}
        <Section title="Progress">
          <div style={{ maxWidth: 500, display: 'flex', flexDirection: 'column', gap: 'var(--cf-space-8)' }}>
            <ProgressBar value={progress} variant="gradient" label="Rendering..." showValue />
            <ProgressBar value={100} variant="success" label="Complete" showValue />
            <ProgressBar value={30} variant="default" size="sm" />
            <Row gap={8}>
              <Button size="sm" variant="ghost" onClick={() => setProgress(Math.max(0, progress - 10))}>-10</Button>
              <Button size="sm" variant="ghost" onClick={() => setProgress(Math.min(100, progress + 10))}>+10</Button>
            </Row>
          </div>
        </Section>

        {/* Spacing & Radius */}
        <Section title="Spacing Scale">
          <Row gap={4} align="end">
            {[2,4,6,8,10,12,16,20,24,32,40,48,64].map(s => (
              <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{
                  width: s, height: s,
                  background: 'var(--cf-accent-primary)',
                  borderRadius: 2, opacity: 0.8,
                }} />
                <span style={{ fontSize: 'var(--cf-text-2xs)', color: 'var(--cf-text-muted)' }}>{s}</span>
              </div>
            ))}
          </Row>
        </Section>

        <Section title="Border Radius">
          <Row gap={12} align="end">
            {[
              { r: 'var(--cf-radius-none)', n: 'none' },
              { r: 'var(--cf-radius-xs)', n: '2' },
              { r: 'var(--cf-radius-sm)', n: '4' },
              { r: 'var(--cf-radius-md)', n: '8' },
              { r: 'var(--cf-radius-lg)', n: '12' },
              { r: 'var(--cf-radius-xl)', n: '16' },
              { r: 'var(--cf-radius-2xl)', n: '20' },
              { r: 'var(--cf-radius-full)', n: 'full' },
            ].map(({ r, n }) => (
              <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{
                  width: 48, height: 48,
                  background: 'var(--cf-accent-primary-muted)',
                  border: '2px solid var(--cf-accent-primary)',
                  borderRadius: r,
                }} />
                <span style={{ fontSize: 'var(--cf-text-2xs)', color: 'var(--cf-text-muted)' }}>{n}</span>
              </div>
            ))}
          </Row>
        </Section>

        {/* Shadows */}
        <Section title="Shadows">
          <Row gap={24}>
            {[
              { s: 'var(--cf-shadow-sm)', n: 'sm' },
              { s: 'var(--cf-shadow-md)', n: 'md' },
              { s: 'var(--cf-shadow-lg)', n: 'lg' },
              { s: 'var(--cf-shadow-xl)', n: 'xl' },
              { s: 'var(--cf-shadow-glow)', n: 'glow' },
            ].map(({ s, n }) => (
              <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 80, height: 80,
                  background: 'var(--cf-surface-card)',
                  borderRadius: 'var(--cf-radius-lg)',
                  boxShadow: s,
                  border: '1px solid var(--cf-border-subtle)',
                }} />
                <span style={{ fontSize: 'var(--cf-text-2xs)', color: 'var(--cf-text-muted)' }}>{n}</span>
              </div>
            ))}
          </Row>
        </Section>

        {/* Layout Controls */}
        <Section title="Layout Controls">
          <p style={{ color: 'var(--cf-text-secondary)', fontSize: 'var(--cf-text-sm)', marginBottom: 'var(--cf-space-8)' }}>
            Resize handles, drag handles, and drop zone indicators for panel layouts.
          </p>
          <Row gap={24} align="stretch">
            <Card variant="default" padding="md" style={{ flex: 1, maxWidth: 300 }}>
              <h3 style={{ fontSize: 'var(--cf-text-sm)', marginBottom: 'var(--cf-space-4)' }}>Horizontal Resize</h3>
              <div style={{ background: 'var(--cf-bg-tertiary)', borderRadius: 'var(--cf-radius-md)', overflow: 'hidden' }}>
                <div style={{ height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--cf-text-2xs)', color: 'var(--cf-text-muted)' }}>Panel A</div>
                <ResizeHandle direction="horizontal" />
                <div style={{ height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--cf-text-2xs)', color: 'var(--cf-text-muted)' }}>Panel B</div>
              </div>
            </Card>
            <Card variant="default" padding="md" style={{ flex: 1, maxWidth: 300 }}>
              <h3 style={{ fontSize: 'var(--cf-text-sm)', marginBottom: 'var(--cf-space-4)' }}>Vertical Resize</h3>
              <div style={{ background: 'var(--cf-bg-tertiary)', borderRadius: 'var(--cf-radius-md)', overflow: 'hidden', display: 'flex', height: 85 }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--cf-text-2xs)', color: 'var(--cf-text-muted)' }}>Left</div>
                <ResizeHandle direction="vertical" />
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--cf-text-2xs)', color: 'var(--cf-text-muted)' }}>Right</div>
              </div>
            </Card>
            <Card variant="default" padding="md" style={{ flex: 1, maxWidth: 300 }}>
              <h3 style={{ fontSize: 'var(--cf-text-sm)', marginBottom: 'var(--cf-space-4)' }}>Drag Handle</h3>
              <div style={{ background: 'var(--cf-bg-tertiary)', borderRadius: 'var(--cf-radius-md)', overflow: 'hidden' }}>
                <DragHandle direction="horizontal" />
                <div style={{ height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--cf-text-2xs)', color: 'var(--cf-text-muted)' }}>Draggable panel</div>
              </div>
              <div style={{ marginTop: 'var(--cf-space-4)', display: 'flex', alignItems: 'center', gap: 'var(--cf-space-4)' }}>
                <div style={{ background: 'var(--cf-bg-tertiary)', borderRadius: 'var(--cf-radius-md)', overflow: 'hidden', display: 'flex', width: 30, height: 80 }}>
                  <DragHandle direction="vertical" />
                </div>
                <span style={{ fontSize: 'var(--cf-text-2xs)', color: 'var(--cf-text-muted)' }}>Vertical variant</span>
              </div>
            </Card>
          </Row>
          <div style={{ marginTop: 'var(--cf-space-6)' }}>
            <h3 style={{ fontSize: 'var(--cf-text-sm)', marginBottom: 'var(--cf-space-4)' }}>Drop Zone Indicator</h3>
            <div style={{ position: 'relative', height: 60, borderRadius: 'var(--cf-radius-md)', overflow: 'hidden' }}>
              <DropZone visible={true} style={{ position: 'absolute', inset: 0 }} />
              <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--cf-text-xs)', color: 'var(--cf-accent-primary)' }}>
                Drop here to dock panel
              </div>
            </div>
          </div>
        </Section>

        {/* Footer */}
        <div style={{
          marginTop: 'var(--cf-space-16)',
          paddingTop: 'var(--cf-space-8)',
          borderTop: '1px solid var(--cf-border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{ fontSize: 'var(--cf-text-sm)', color: 'var(--cf-text-muted)' }}>
            ClipFlow AI Design System &middot; Streamlabs Brand &middot; Tokens synced to Figma via figma-variables.json
          </span>
          <Badge variant="accent" size="md">React + Figma + GitHub</Badge>
        </div>
      </div>
    </>
  )
}
