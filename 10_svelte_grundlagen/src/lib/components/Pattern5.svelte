<script>
    import chroma from 'chroma-js';
    import Slider from '$lib/ui/Slider.svelte';
    import RangeSlider from '$lib/ui/RangeSlider.svelte';
    import { appState } from '$lib/appState.svelte.js';
    import PresetSwitcher from '$lib/ui/PresetSwitcher.svelte';
    import Toggle from '$lib/ui/Toggle.svelte';

    let use3DEffect = $state(false);

    const scale = 2;

    const presets = [
        { hueMin: 0, hueMax: 278, lightnessMin: 39, lightnessMax: 70, chromaMin: 0.21, chromaMax: 0.31 },
        { hueMin: 191,  hueMax: 360, lightnessMin: 39, lightnessMax: 70, chromaMin: 0.21, chromaMax: 0.31 },
        { hueMin: 82, hueMax: 360, lightnessMin: 39, lightnessMax: 70, chromaMin: 0.21, chromaMax: 0.31 },
    ];

    let squareInset = 0;
    let centerX     = 0;
    let centerY     = 0;

    let hueMin           = $state(0);
    let hueMax           = $state(278);
    let lightnessMin     = $state(39);
    let lightnessMax     = $state(70);
    let chromaMin        = $state(0.21);
    let chromaMax        = $state(0.31);

    let count        = $derived(Math.ceil(500 / appState.squareSize) + 6);
    let countOffset  = $derived(Math.ceil(count / 2));

    let diamonds = $derived([
        { tx: 0,          ty: 0,                               s: 1 },
        { tx: appState.squareSize, ty: appState.squareSize * (1 - appState.squareOffset), s: 1 - appState.squareOffset },
    ]);

    let colors = $derived((() => {
        const hueRange = hueMax - hueMin;
        const hues = [
            hueMin + hueRange * 0 / 3,
            hueMin + hueRange * 1 / 3,
            hueMin + hueRange * 2 / 3,
        ];
        const lDark  = lightnessMin / 100;
        const lLight = lightnessMax / 100;

        const baseColors = [
            chroma.oklch(lDark,  chromaMin, hues[0]).hex(),
            chroma.oklch(lLight, chromaMax, hues[0]).hex(),
            chroma.oklch(lLight, chromaMax, hues[1]).hex(),
            chroma.oklch(lDark,  chromaMin, hues[1]).hex(),
            chroma.oklch(lDark,  chromaMin, hues[2]).hex(),
            chroma.oklch(lLight, chromaMax, hues[2]).hex(),
        ];

        if (!use3DEffect) {
            return baseColors;
        }

        const sorted = [...baseColors].sort(
            (a, b) => chroma(a).get('oklch.l') - chroma(b).get('oklch.l')
        );

        const lMin = chroma(sorted[0]).get('oklch.l');
        const lMax = chroma(sorted[5]).get('oklch.l');

        const evenlySpaced = sorted.map((color, i) => {
            const newL = lMin + (lMax - lMin) * i / 5;
            const [, c, h] = chroma(color).oklch();
            return chroma.oklch(newL, c, h).hex();
        });

        const ranks = { A: 4, B: 6, C: 1, D: 5, E: 2, F: 3 };

        return [
            evenlySpaced[ranks.A - 1],
            evenlySpaced[ranks.B - 1],
            evenlySpaced[ranks.C - 1],
            evenlySpaced[ranks.D - 1],
            evenlySpaced[ranks.E - 1],
            evenlySpaced[ranks.F - 1],
        ];
    })());
</script>

<div class="svg-container">
    <svg class="svg-canvas" viewBox="-500 -500 1000 1000">
        <g transform="scale({scale})">
            {#each Array(count) as _, yi}
                <g transform="translate({(yi - countOffset) * (appState.squareSize * appState.squareOffset)} {(yi - countOffset) * (appState.squareSize * (2 - appState.squareOffset))})">
                    {#each Array(count) as _, xi}
                        <g transform="translate({(xi - countOffset) * (appState.squareSize * (2 - appState.squareOffset))} {(xi - countOffset) * (-(appState.squareSize * appState.squareOffset))})">

                            {#each diamonds as { tx, ty, s }}
                                <g transform="translate({tx} {ty}) scale({s})">
                                    <polygon
                                        points="0,{-appState.squareSize} {-appState.squareSize},0 {-(appState.squareSize * (1 - squareInset / 100))},0 {centerX+centerY},{-appState.squareSize * appState.squarePoint / 100 - centerX + centerY}"
                                        fill={colors[0]}
                                    ></polygon>
                                    <polygon
                                        points="0,{-appState.squareSize} {appState.squareSize},0 {appState.squareSize * (1 - squareInset / 100)},0 {centerX+centerY},{-appState.squareSize * appState.squarePoint / 100 - centerX + centerY}"
                                        fill={colors[1]}
                                    ></polygon>
                                    <polygon
                                        points="{-(appState.squareSize * (1 - squareInset / 100))},0 {centerX+centerY},{-appState.squareSize * appState.squarePoint / 100 - centerX + centerY} {appState.squareSize * (1 - squareInset / 100)},0 {centerX+centerY},{-centerX + centerY}"
                                        fill={colors[2]}
                                    ></polygon>
                                    <polygon
                                        points="{-(appState.squareSize * (1 - squareInset / 100))},0 {centerX+centerY},{appState.squareSize * appState.squarePoint / 100 - centerX + centerY} {appState.squareSize * (1 - squareInset / 100)},0 {centerX+centerY},{-centerX + centerY}"
                                        fill={colors[3]}
                                    ></polygon>
                                    <polygon
                                        points="{-appState.squareSize},0 {-(appState.squareSize * (1 - squareInset / 100))},0 {centerX+centerY},{appState.squareSize * appState.squarePoint / 100 - centerX + centerY} 0,{appState.squareSize}"
                                        fill={colors[4]}
                                    ></polygon>
                                    <polygon
                                        points="{appState.squareSize},0 {appState.squareSize * (1 - squareInset / 100)},0 {centerX+centerY},{appState.squareSize * appState.squarePoint / 100 - centerX + centerY} 0,{appState.squareSize}"
                                        fill={colors[5]}
                                    ></polygon>
                                </g>
                            {/each}

                        </g>
                    {/each}
                </g>
            {/each}
        </g>
    </svg>
</div>

<div class="sidebar-right">
<div class="slider-row">
     <Slider      min={30}  max={100}             label="Größe"             bind:value={appState.squareSize}/>
</div>
<div class="slider-row">
    <PresetSwitcher
        {presets}
        bind:hueMin
        bind:hueMax
        bind:lightnessMin
        bind:lightnessMax
        bind:chromaMin
        bind:chromaMax
    />
    <Toggle bind:value={use3DEffect} label="3D-Effekt" />
    <RangeSlider min={0}   max={360}             label="Farbton-Bereich"        bind:value1={hueMin}        bind:value2={hueMax}/>
    <RangeSlider min={0}   max={100}             label="Helligkeits-Bereich"  bind:value1={lightnessMin}  bind:value2={lightnessMax}/>
    <RangeSlider min={0}   max={0.4} step={0.01} label="Sättigungs-Bereich"     bind:value1={chromaMin}     bind:value2={chromaMax}/>
</div>
</div>

<style>
    .slider-row {
        padding-bottom: 0.75rem;
        margin-bottom: 0.75rem;
        border-bottom: 1px solid #444;
    }

    .slider-row:last-child {
        border-bottom: none;
        margin-bottom: 0;
        padding-bottom: 0;
    }
</style>