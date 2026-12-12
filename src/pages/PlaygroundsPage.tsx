import React, { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';

type PlaygroundTab = 'flexbox' | 'grid' | 'box-model' | 'effects';

interface PlaygroundsPageProps {
  initialTab?: PlaygroundTab;
}

export const PlaygroundsPage: React.FC<PlaygroundsPageProps> = ({ initialTab }) => {
  const [activeTab, setActiveTab] = useState<PlaygroundTab>(initialTab || 'flexbox');
  const [copiedCss, setCopiedCss] = useState(false);

  // Flexbox State
  const [flexDir, setFlexDir] = useState<'row' | 'row-reverse' | 'column'>('row');
  const [flexJustify, setFlexJustify] = useState<
    'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly'
  >('space-between');
  const [flexAlign, setFlexAlign] = useState<'stretch' | 'flex-start' | 'center' | 'flex-end'>('center');
  const [flexWrap, setFlexWrap] = useState<'nowrap' | 'wrap'>('wrap');
  const [flexGap, setFlexGap] = useState(12);
  const [flexCount, setFlexCount] = useState(4);

  // Grid State
  const [gridCols, setGridCols] = useState<'repeat(2, 1fr)' | 'repeat(3, 1fr)' | '120px 1fr 1fr' | 'repeat(auto-fit, minmax(110px, 1fr))'>('repeat(3, 1fr)');
  const [gridRowHeight, setGridRowHeight] = useState(72);
  const [gridGap, setGridGap] = useState(12);
  const [gridJustifyItems, setGridJustifyItems] = useState<'stretch' | 'start' | 'center' | 'end'>('stretch');
  const [gridCount, setGridCount] = useState(6);

  // Box Model State
  const [boxWidth, setBoxWidth] = useState(220);
  const [boxHeight, setBoxHeight] = useState(100);
  const [boxPadding, setBoxPadding] = useState(20);
  const [boxBorder, setBoxBorder] = useState(4);
  const [boxMargin, setBoxMargin] = useState(18);
  const [boxSizing, setBoxSizing] = useState<'content-box' | 'border-box'>('border-box');

  // Effects State
  const [fxRadius, setFxRadius] = useState(12);
  const [fxShadowX, setFxShadowX] = useState(6);
  const [fxShadowY, setFxShadowY] = useState(6);
  const [fxShadowBlur, setFxShadowBlur] = useState(0);
  const [fxOpacity, setFxOpacity] = useState(1);
  const [fxBlur, setFxBlur] = useState(8);

  const generatedCss = (() => {
    if (activeTab === 'flexbox') {
      return `.flex-container {
  display: flex;
  flex-direction: ${flexDir};
  justify-content: ${flexJustify};
  align-items: ${flexAlign};
  flex-wrap: ${flexWrap};
  gap: ${flexGap}px;
}`;
    }
    if (activeTab === 'grid') {
      return `.grid-container {
  display: grid;
  grid-template-columns: ${gridCols};
  grid-auto-rows: ${gridRowHeight}px;
  gap: ${gridGap}px;
  justify-items: ${gridJustifyItems};
}`;
    }
    if (activeTab === 'box-model') {
      return `.box {
  box-sizing: ${boxSizing};
  width: ${boxWidth}px;
  height: ${boxHeight}px;
  padding: ${boxPadding}px;
  border: ${boxBorder}px solid #64ffda;
  margin: ${boxMargin}px;
}`;
    }
    return `.effect-card {
  border-radius: ${fxRadius}px;
  box-shadow: ${fxShadowX}px ${fxShadowY}px ${fxShadowBlur}px rgba(100, 255, 218, 0.35);
  opacity: ${fxOpacity};
  backdrop-filter: blur(${fxBlur}px);
}`;
  })();

  const handleCopyCss = async () => {
    try {
      await navigator.clipboard.writeText(generatedCss);
      setCopiedCss(true);
      window.setTimeout(() => setCopiedCss(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleReset = () => {
    if (activeTab === 'flexbox') {
      setFlexDir('row');
      setFlexJustify('space-between');
      setFlexAlign('center');
      setFlexWrap('wrap');
      setFlexGap(12);
      setFlexCount(4);
    } else if (activeTab === 'grid') {
      setGridCols('repeat(3, 1fr)');
      setGridRowHeight(72);
      setGridGap(12);
      setGridJustifyItems('stretch');
      setGridCount(6);
    } else if (activeTab === 'box-model') {
      setBoxWidth(220);
      setBoxHeight(100);
      setBoxPadding(20);
      setBoxBorder(4);
      setBoxMargin(18);
      setBoxSizing('border-box');
    } else {
      setFxRadius(12);
      setFxShadowX(6);
      setFxShadowY(6);
      setFxShadowBlur(0);
      setFxOpacity(1);
      setFxBlur(8);
    }
  };

  // Exact Box Model Calculations
  const totalRenderedWidth =
    boxSizing === 'border-box' ? boxWidth : boxWidth + boxPadding * 2 + boxBorder * 2;
  const totalRenderedHeight =
    boxSizing === 'border-box' ? boxHeight : boxHeight + boxPadding * 2 + boxBorder * 2;
  const contentBoxWidth =
    boxSizing === 'border-box' ? Math.max(0, boxWidth - boxPadding * 2 - boxBorder * 2) : boxWidth;
  const contentBoxHeight =
    boxSizing === 'border-box' ? Math.max(0, boxHeight - boxPadding * 2 - boxBorder * 2) : boxHeight;

  return (
    <div className="playgrounds-page mx-auto max-w-[1280px] px-4 py-8 sm:px-6">
      <div className="border-b border-[#1e293b] pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#60a5fa]">
          Visual CSS Experimentation Labs
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#f8fafc]">
          Interactive CSS Playgrounds
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#94a3b8]">
          Adjust live controls to see how Flexbox axes, CSS Grid tracks, Box Model dimensions, and visual effects respond immediately. Copy ready-to-use CSS anytime.
        </p>

        {/* Playground Switcher */}
        <div className="mt-5 inline-flex flex-wrap gap-1.5 rounded-xl border border-[#1e293b] bg-[#0b0f19] p-1">
          {(
            [
              { id: 'flexbox', label: 'Flexbox Playground' },
              { id: 'grid', label: 'Grid Playground' },
              { id: 'box-model', label: 'Box Model Inspector' },
              { id: 'effects', label: 'Effects & Shadows' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#264de4] text-white'
                  : 'text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Two-Zone Playground */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Controls & Generated CSS */}
        <div className="space-y-5 lg:col-span-5">
          <div className="card-surface p-5">
            <div className="flex items-center justify-between border-b border-[#1e293b] pb-3">
              <h2 className="font-display text-base font-bold text-[#f8fafc]">Controls</h2>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded border border-[#1e293b] px-2.5 py-1 text-xs text-[#94a3b8] hover:border-[#64ffda] hover:text-[#f8fafc]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {activeTab === 'flexbox' && (
              <div className="mt-4 space-y-4 text-xs">
                <div>
                  <label className="mb-1.5 block font-medium text-[#f8fafc]">flex-direction</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['row', 'row-reverse', 'column'] as const).map((dir) => (
                      <button
                        key={dir}
                        type="button"
                        onClick={() => setFlexDir(dir)}
                        className={`rounded border py-1.5 font-mono ${
                          flexDir === dir
                            ? 'border-[#64ffda] bg-[#64ffda]/15 text-[#64ffda]'
                            : 'border-[#1e293b] bg-[#010409] text-[#94a3b8]'
                        }`}
                      >
                        {dir}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="flex-justify" className="mb-1.5 block font-medium text-[#f8fafc]">
                    justify-content (Main Axis)
                  </label>
                  <select
                    id="flex-justify"
                    value={flexJustify}
                    onChange={(e) => setFlexJustify(e.target.value as typeof flexJustify)}
                    className="w-full rounded-lg border border-[#1e293b] bg-[#010409] px-3 py-2 font-mono text-[#f8fafc]"
                  >
                    <option value="flex-start">flex-start</option>
                    <option value="center">center</option>
                    <option value="flex-end">flex-end</option>
                    <option value="space-between">space-between</option>
                    <option value="space-around">space-around</option>
                    <option value="space-evenly">space-evenly</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="flex-align" className="mb-1.5 block font-medium text-[#f8fafc]">
                    align-items (Cross Axis)
                  </label>
                  <select
                    id="flex-align"
                    value={flexAlign}
                    onChange={(e) => setFlexAlign(e.target.value as typeof flexAlign)}
                    className="w-full rounded-lg border border-[#1e293b] bg-[#010409] px-3 py-2 font-mono text-[#f8fafc]"
                  >
                    <option value="stretch">stretch</option>
                    <option value="flex-start">flex-start</option>
                    <option value="center">center</option>
                    <option value="flex-end">flex-end</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-medium text-[#f8fafc]">flex-wrap</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['nowrap', 'wrap'] as const).map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setFlexWrap(w)}
                        className={`rounded border py-1.5 font-mono ${
                          flexWrap === w
                            ? 'border-[#64ffda] bg-[#64ffda]/15 text-[#64ffda]'
                            : 'border-[#1e293b] bg-[#010409] text-[#94a3b8]'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="flex-gap" className="font-medium text-[#f8fafc]">gap</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{flexGap}px</span>
                  </div>
                  <input
                    id="flex-gap"
                    type="range"
                    min={0}
                    max={36}
                    value={flexGap}
                    onChange={(e) => setFlexGap(Number(e.target.value))}
                    className="mt-1 w-full accent-[#64ffda]"
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="flex-count" className="font-medium text-[#f8fafc]">Flex Items</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{flexCount}</span>
                  </div>
                  <input
                    id="flex-count"
                    type="range"
                    min={2}
                    max={7}
                    value={flexCount}
                    onChange={(e) => setFlexCount(Number(e.target.value))}
                    className="mt-1 w-full accent-[#64ffda]"
                  />
                </div>
              </div>
            )}

            {activeTab === 'grid' && (
              <div className="mt-4 space-y-4 text-xs">
                <div>
                  <label htmlFor="grid-cols" className="mb-1.5 block font-medium text-[#f8fafc]">
                    grid-template-columns
                  </label>
                  <select
                    id="grid-cols"
                    value={gridCols}
                    onChange={(e) => setGridCols(e.target.value as typeof gridCols)}
                    className="w-full rounded-lg border border-[#1e293b] bg-[#010409] px-3 py-2 font-mono text-[#f8fafc]"
                  >
                    <option value="repeat(2, 1fr)">repeat(2, 1fr)</option>
                    <option value="repeat(3, 1fr)">repeat(3, 1fr)</option>
                    <option value="120px 1fr 1fr">120px 1fr 1fr</option>
                    <option value="repeat(auto-fit, minmax(110px, 1fr))">repeat(auto-fit, minmax(110px, 1fr))</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="grid-justify-items" className="mb-1.5 block font-medium text-[#f8fafc]">
                    justify-items
                  </label>
                  <select
                    id="grid-justify-items"
                    value={gridJustifyItems}
                    onChange={(e) => setGridJustifyItems(e.target.value as typeof gridJustifyItems)}
                    className="w-full rounded-lg border border-[#1e293b] bg-[#010409] px-3 py-2 font-mono text-[#f8fafc]"
                  >
                    <option value="stretch">stretch</option>
                    <option value="start">start</option>
                    <option value="center">center</option>
                    <option value="end">end</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="grid-row-h" className="font-medium text-[#f8fafc]">grid-auto-rows</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{gridRowHeight}px</span>
                  </div>
                  <input
                    id="grid-row-h"
                    type="range"
                    min={48}
                    max={120}
                    value={gridRowHeight}
                    onChange={(e) => setGridRowHeight(Number(e.target.value))}
                    className="mt-1 w-full accent-[#64ffda]"
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="grid-gap" className="font-medium text-[#f8fafc]">gap</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{gridGap}px</span>
                  </div>
                  <input
                    id="grid-gap"
                    type="range"
                    min={0}
                    max={32}
                    value={gridGap}
                    onChange={(e) => setGridGap(Number(e.target.value))}
                    className="mt-1 w-full accent-[#64ffda]"
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="grid-count" className="font-medium text-[#f8fafc]">Grid Items</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{gridCount}</span>
                  </div>
                  <input
                    id="grid-count"
                    type="range"
                    min={3}
                    max={9}
                    value={gridCount}
                    onChange={(e) => setGridCount(Number(e.target.value))}
                    className="mt-1 w-full accent-[#64ffda]"
                  />
                </div>
              </div>
            )}

            {activeTab === 'box-model' && (
              <div className="mt-4 space-y-4 text-xs">
                <div>
                  <label className="mb-1.5 block font-medium text-[#f8fafc]">box-sizing</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['border-box', 'content-box'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setBoxSizing(mode)}
                        className={`rounded border py-1.5 font-mono ${
                          boxSizing === mode
                            ? 'border-[#64ffda] bg-[#64ffda]/15 text-[#64ffda]'
                            : 'border-[#1e293b] bg-[#010409] text-[#94a3b8]'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="bm-width" className="font-medium text-[#f8fafc]">Declared width</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{boxWidth}px</span>
                  </div>
                  <input
                    id="bm-width"
                    type="range"
                    min={120}
                    max={300}
                    value={boxWidth}
                    onChange={(e) => setBoxWidth(Number(e.target.value))}
                    className="mt-1 w-full accent-[#64ffda]"
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="bm-padding" className="font-medium text-[#f8fafc]">padding</label>
                    <span className="font-mono text-[#60a5fa] tabular-nums">{boxPadding}px</span>
                  </div>
                  <input
                    id="bm-padding"
                    type="range"
                    min={0}
                    max={40}
                    value={boxPadding}
                    onChange={(e) => setBoxPadding(Number(e.target.value))}
                    className="mt-1 w-full accent-[#60a5fa]"
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="bm-border" className="font-medium text-[#f8fafc]">border-width</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{boxBorder}px</span>
                  </div>
                  <input
                    id="bm-border"
                    type="range"
                    min={0}
                    max={16}
                    value={boxBorder}
                    onChange={(e) => setBoxBorder(Number(e.target.value))}
                    className="mt-1 w-full accent-[#64ffda]"
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="bm-margin" className="font-medium text-[#f8fafc]">margin</label>
                    <span className="font-mono text-[#f7df1e] tabular-nums">{boxMargin}px</span>
                  </div>
                  <input
                    id="bm-margin"
                    type="range"
                    min={0}
                    max={36}
                    value={boxMargin}
                    onChange={(e) => setBoxMargin(Number(e.target.value))}
                    className="mt-1 w-full accent-[#f7df1e]"
                  />
                </div>
              </div>
            )}

            {activeTab === 'effects' && (
              <div className="mt-4 space-y-4 text-xs">
                <div>
                  <div className="flex justify-between">
                    <label htmlFor="fx-radius" className="font-medium text-[#f8fafc]">border-radius</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{fxRadius}px</span>
                  </div>
                  <input
                    id="fx-radius"
                    type="range"
                    min={0}
                    max={40}
                    value={fxRadius}
                    onChange={(e) => setFxRadius(Number(e.target.value))}
                    className="mt-1 w-full accent-[#64ffda]"
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="fx-sx" className="font-medium text-[#f8fafc]">shadow X / Y offset</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{fxShadowX}px / {fxShadowY}px</span>
                  </div>
                  <div className="mt-1 grid grid-cols-2 gap-2">
                    <input
                      id="fx-sx"
                      type="range"
                      min={-16}
                      max={20}
                      value={fxShadowX}
                      onChange={(e) => setFxShadowX(Number(e.target.value))}
                      aria-label="Shadow X offset"
                      className="accent-[#64ffda]"
                    />
                    <input
                      type="range"
                      min={-16}
                      max={20}
                      value={fxShadowY}
                      onChange={(e) => setFxShadowY(Number(e.target.value))}
                      aria-label="Shadow Y offset"
                      className="accent-[#64ffda]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="fx-sblur" className="font-medium text-[#f8fafc]">shadow blur</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{fxShadowBlur}px</span>
                  </div>
                  <input
                    id="fx-sblur"
                    type="range"
                    min={0}
                    max={40}
                    value={fxShadowBlur}
                    onChange={(e) => setFxShadowBlur(Number(e.target.value))}
                    className="mt-1 w-full accent-[#64ffda]"
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="fx-opacity" className="font-medium text-[#f8fafc]">opacity</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{fxOpacity}</span>
                  </div>
                  <input
                    id="fx-opacity"
                    type="range"
                    min={0.2}
                    max={1}
                    step={0.05}
                    value={fxOpacity}
                    onChange={(e) => setFxOpacity(Number(e.target.value))}
                    className="mt-1 w-full accent-[#64ffda]"
                  />
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="fx-blur" className="font-medium text-[#f8fafc]">backdrop-filter blur</label>
                    <span className="font-mono text-[#64ffda] tabular-nums">{fxBlur}px</span>
                  </div>
                  <input
                    id="fx-blur"
                    type="range"
                    min={0}
                    max={24}
                    value={fxBlur}
                    onChange={(e) => setFxBlur(Number(e.target.value))}
                    className="mt-1 w-full accent-[#64ffda]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Generated CSS Snippet */}
          <div className="card-surface overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#1e293b] bg-[#0b0f19] px-4 py-2.5">
              <span className="font-mono text-xs font-semibold text-[#f8fafc]">Generated CSS</span>
              <button
                type="button"
                onClick={handleCopyCss}
                className="inline-flex items-center gap-1 rounded border border-[#1e293b] px-2.5 py-1 text-xs text-[#f8fafc] hover:border-[#64ffda]"
              >
                {copiedCss ? <Check className="h-3.5 w-3.5 text-[#64ffda]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedCss ? 'Copied!' : 'Copy CSS'}</span>
              </button>
            </div>
            <pre className="overflow-x-auto bg-[#010409] p-4 font-mono text-xs leading-relaxed text-[#64ffda]">
              <code>{generatedCss}</code>
            </pre>
          </div>
        </div>

        {/* Live Visual Stage */}
        <div className="card-surface flex flex-col justify-between p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-3">
              <h2 className="font-display text-base font-bold text-[#f8fafc]">Live Visual Result</h2>
              {activeTab === 'flexbox' && (
                <span className="font-mono text-xs text-[#94a3b8]">
                  Main Axis: {flexDir === 'column' ? 'Vertical' : 'Horizontal'} · Cross Axis:{' '}
                  {flexDir === 'column' ? 'Horizontal' : 'Vertical'}
                </span>
              )}
              {activeTab === 'box-model' && (
                <span className="font-mono text-xs text-[#64ffda] tabular-nums">
                  Total Border Box: {totalRenderedWidth}px × {totalRenderedHeight}px
                </span>
              )}
            </div>

            {activeTab === 'flexbox' && (
              <div
                className="mt-5 min-h-[320px] rounded-xl border border-dashed border-[#334155] bg-[#010409] p-4"
                style={{
                  display: 'flex',
                  flexDirection: flexDir,
                  justifyContent: flexJustify,
                  alignItems: flexAlign,
                  flexWrap: flexWrap,
                  gap: `${flexGap}px`,
                }}
              >
                {Array.from({ length: flexCount }, (_, idx) => (
                  <div
                    key={idx}
                    className="flex min-h-[54px] min-w-[68px] items-center justify-center rounded-lg border border-[#64ffda] bg-[#0d1326] px-4 py-2 font-mono text-sm font-bold text-[#64ffda]"
                  >
                    Item {idx + 1}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'grid' && (
              <div
                className="mt-5 min-h-[320px] rounded-xl border border-dashed border-[#334155] bg-[#010409] p-4"
                style={{
                  display: 'grid',
                  gridTemplateColumns: gridCols,
                  gridAutoRows: `${gridRowHeight}px`,
                  gap: `${gridGap}px`,
                  justifyItems: gridJustifyItems,
                }}
              >
                {Array.from({ length: gridCount }, (_, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-center rounded-lg border border-[#60a5fa] bg-[#0d1326] px-4 font-mono text-sm font-bold text-[#60a5fa]"
                  >
                    Cell {idx + 1}
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'box-model' && (
              <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-[#1e293b] bg-[#010409] p-6">
                <div
                  className="inline-block rounded border border-dashed border-[#f7df1e]/70 bg-[#f7df1e]/10"
                  style={{ padding: `${boxMargin}px` }}
                >
                  <div
                    className="rounded bg-[#60a5fa]/15 text-center font-mono text-xs text-[#f8fafc]"
                    style={{
                      boxSizing,
                      width: `${boxWidth}px`,
                      height: `${boxHeight}px`,
                      padding: `${boxPadding}px`,
                      border: `${boxBorder}px solid #64ffda`,
                    }}
                  >
                    <div className="flex h-full w-full items-center justify-center rounded bg-[#0d1326] px-2 text-center font-mono text-[11px] text-[#64ffda] tabular-nums">
                      Content: {contentBoxWidth}×{contentBoxHeight}px
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid w-full grid-cols-2 gap-3 border-t border-[#1e293b] pt-4 text-xs tabular-nums sm:grid-cols-4">
                  <div>
                    <span className="text-[#94a3b8]">Content Area</span>
                    <p className="font-mono font-bold text-[#f8fafc]">
                      {contentBoxWidth}×{contentBoxHeight}px
                    </p>
                  </div>
                  <div>
                    <span className="text-[#60a5fa]">Padding (×2)</span>
                    <p className="font-mono font-bold text-[#f8fafc]">{boxPadding * 2}px</p>
                  </div>
                  <div>
                    <span className="text-[#64ffda]">Border (×2)</span>
                    <p className="font-mono font-bold text-[#f8fafc]">{boxBorder * 2}px</p>
                  </div>
                  <div>
                    <span className="text-[#f7df1e]">Margin (outer)</span>
                    <p className="font-mono font-bold text-[#f8fafc]">+{boxMargin * 2}px</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'effects' && (
              <div
                className="mt-5 flex min-h-[320px] items-center justify-center rounded-xl border border-[#1e293b] p-8"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 30% 35%, rgba(99, 102, 241, 0.45), transparent 50%), radial-gradient(circle at 75% 65%, rgba(100, 255, 218, 0.3), transparent 45%)',
                  backgroundColor: '#010409',
                }}
              >
                <div
                  className="w-full max-w-sm border border-[#64ffda]/50 bg-[#0d1326]/70 p-6 text-center"
                  style={{
                    borderRadius: `${fxRadius}px`,
                    boxShadow: `${fxShadowX}px ${fxShadowY}px ${fxShadowBlur}px rgba(100, 255, 218, 0.35)`,
                    opacity: fxOpacity,
                    backdropFilter: `blur(${fxBlur}px)`,
                  }}
                >
                  <h3 className="font-display text-lg font-bold text-[#f8fafc]">
                    Interactive Surface Card
                  </h3>
                  <p className="mt-2 text-xs text-[#94a3b8]">
                    Adjust radius, shadow offsets/blur, opacity, and backdrop blur in real time.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
