<script>
    import Slider from '$lib/ui/Slider.svelte';
    import { appState } from '$lib/appState.svelte.js';

    const scale = 2;

    let rotation = $state(0);

    let gridStep    = $derived((() => {
        const r = rotation * Math.PI / 180;
        return appState.squareSize * 2 * (Math.cos(r) + Math.sin(r));
    })());

    let count       = $derived(Math.ceil(500 / gridStep) + 6);
    let countOffset = $derived(Math.ceil(count / 2));

    let diamonds = $derived((() => {
        const r = rotation * Math.PI / 180;
        const s = appState.squareSize;
        const offset = s * (Math.cos(r) + Math.sin(r));
        return [
            { tx: 0,      ty: 0,      rot:  rotation },
            { tx: offset, ty: offset, rot: -rotation },
        ];
    })());

    let offsetX = $derived((() => {
        const r = rotation * Math.PI / 180;
        return appState.squareSize * (Math.cos(r) + Math.sin(r));
    })());
    let scaleX = $derived(Math.SQRT2 * Math.sin((90 -rotation) / 180 * Math.PI));
    let scaleY = $derived(Math.SQRT2 * Math.sin(rotation / 180 * Math.PI));
    
</script>

<div class="svg-container">
    <svg class="svg-canvas" viewBox="-500 -500 1000 1000">
        <g transform="scale({scale})">
            {#each Array(count) as _, yi}
                <g transform="translate({0} {(yi - countOffset) * gridStep})">
                    {#each Array(count) as _, xi}
                        <g transform="translate({(xi - countOffset) * gridStep} {0})">

                            {#each diamonds as { tx, ty, rot }}
                                <g transform="translate({tx} {ty}) rotate({rot})">
                                    <polygon
                                        points="0,{-appState.squareSize} {-appState.squareSize},0 {0},{-appState.squareSize * appState.squarePoint / 100}"
                                        fill="#4A7C6F"
                                    ></polygon>
                                    <polygon
                                        points="0,{-appState.squareSize} {appState.squareSize},0 {0},{-appState.squareSize * appState.squarePoint / 100}"
                                        fill="#A8C5BC"
                                    ></polygon>
                                    <polygon
                                        points="{-appState.squareSize},0 {0},{-appState.squareSize * appState.squarePoint / 100} {appState.squareSize},0"
                                        fill="#1B1C2A"
                                    ></polygon>
                                    <polygon
                                        points="{-appState.squareSize},0 {0},{appState.squareSize * appState.squarePoint / 100} {appState.squareSize},0"
                                        fill="#4C4F68"
                                    ></polygon>
                                    <polygon
                                        points="{-appState.squareSize},0 {0},{appState.squareSize * appState.squarePoint / 100} 0,{appState.squareSize}"
                                        fill="#8A6520"
                                    ></polygon>
                                    <polygon
                                        points="{appState.squareSize},0 {0},{appState.squareSize * appState.squarePoint / 100} 0,{appState.squareSize}"
                                        fill="#D4A853"
                                    ></polygon>
                                </g>
                            {/each}

                            <!-- gestauchtes Rauten-Modul -->
                            <g transform="translate({offsetX} {0}) rotate({45}) scale({scaleX} {scaleY})">
                                <polygon
                                    points="0,{-appState.squareSize} {-appState.squareSize},0 {0},{-appState.squareSize * appState.squarePoint / 100}"
                                    fill="#4A7C6F"
                                ></polygon>
                                <polygon
                                    points="0,{-appState.squareSize} {appState.squareSize},0 {0},{-appState.squareSize * appState.squarePoint / 100}"
                                    fill="#A8C5BC"
                                ></polygon>
                                <polygon
                                    points="{-appState.squareSize},0 {0},{-appState.squareSize * appState.squarePoint / 100} {appState.squareSize},0"
                                    fill="#1B1C2A"
                                ></polygon>
                                <polygon
                                    points="{-appState.squareSize},0 {0},{appState.squareSize * appState.squarePoint / 100} {appState.squareSize},0"
                                    fill="#4C4F68"
                                ></polygon>
                                <polygon
                                    points="{-appState.squareSize},0 {0},{appState.squareSize * appState.squarePoint / 100} 0,{appState.squareSize}"
                                    fill="#8A6520"
                                ></polygon>
                                <polygon
                                    points="{appState.squareSize},0 {0},{appState.squareSize * appState.squarePoint / 100} 0,{appState.squareSize}"
                                    fill="#D4A853"
                                ></polygon>
                            </g>

                            <!-- gestauchtes Rauten-Modul -->
                            <g transform="translate({0} {offsetX}) rotate({-45}) scale({scaleX} {scaleY})">
                                <polygon
                                    points="0,{-appState.squareSize} {-appState.squareSize},0 {0},{-appState.squareSize * appState.squarePoint / 100}"
                                    fill="#4A7C6F"
                                ></polygon>
                                <polygon
                                    points="0,{-appState.squareSize} {appState.squareSize},0 {0},{-appState.squareSize * appState.squarePoint / 100}"
                                    fill="#A8C5BC"
                                ></polygon>
                                <polygon
                                    points="{-appState.squareSize},0 {0},{-appState.squareSize * appState.squarePoint / 100} {appState.squareSize},0"
                                    fill="#1B1C2A"
                                ></polygon>
                                <polygon
                                    points="{-appState.squareSize},0 {0},{appState.squareSize * appState.squarePoint / 100} {appState.squareSize},0"
                                    fill="#4C4F68"
                                ></polygon>
                                <polygon
                                    points="{-appState.squareSize},0 {0},{appState.squareSize * appState.squarePoint / 100} 0,{appState.squareSize}"
                                    fill="#8A6520"
                                ></polygon>
                                <polygon
                                    points="{appState.squareSize},0 {0},{appState.squareSize * appState.squarePoint / 100} 0,{appState.squareSize}"
                                    fill="#D4A853"
                                ></polygon>
                            </g>
                        </g>
                    {/each}
                </g>
            {/each}
        </g>
    </svg>
</div>

<div class="sidebar-right">
<div class="slider-row">
    <Slider min={30}  max={100} label="Größe"        bind:value={appState.squareSize}/>
</div>
<div class="slider-row">
    <Slider min={0}   max={100} label="Spitzenhöhe" bind:value={appState.squarePoint}/>
</div>
<div class="slider-row">
    <Slider min={0}   max={90}  label="Rotation"    bind:value={rotation}/>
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