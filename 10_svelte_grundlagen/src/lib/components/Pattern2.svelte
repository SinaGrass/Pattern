<script>
    import Slider from '$lib/ui/Slider.svelte';
    import { appState } from '$lib/appState.svelte.js';

    const scale = 2;

    let squareInset = $state(0);

    let count        = $derived(Math.ceil(500 / appState.squareSize) + 6);
    let countOffset  = $derived(Math.ceil(count / 2));

    let diamonds = $derived([
        { tx: 0,          ty: 0,                             s: 1 },
        { tx: appState.squareSize, ty: appState.squareSize * (1 - appState.squareOffset), s: 1 - appState.squareOffset },
    ]);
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
                                        points="0,{-appState.squareSize} {-appState.squareSize},0 {-(appState.squareSize * (1 - squareInset / 100))},0 {0},{-appState.squareSize * appState.squarePoint / 100}"
                                        fill="#4A7C6F"
                                    ></polygon>
                                    <polygon
                                        points="0,{-appState.squareSize} {appState.squareSize},0 {appState.squareSize * (1 - squareInset / 100)},0 {0},{-appState.squareSize * appState.squarePoint / 100}"
                                        fill="#A8C5BC"
                                    ></polygon>
                                    <polygon
                                        points="{-(appState.squareSize * (1 - squareInset / 100))},0 {0},{-appState.squareSize * appState.squarePoint / 100} {appState.squareSize * (1 - squareInset / 100)},0"
                                        fill="#1B1C2A"
                                    ></polygon>
                                    <polygon
                                        points="{-(appState.squareSize * (1 - squareInset / 100))},0 {0},{appState.squareSize * appState.squarePoint / 100} {appState.squareSize * (1 - squareInset / 100)},0"
                                        fill="#4C4F68"
                                    ></polygon>
                                    <polygon
                                        points="{-appState.squareSize},0 {-(appState.squareSize * (1 - squareInset / 100))},0 {0},{appState.squareSize * appState.squarePoint / 100} 0,{appState.squareSize}"
                                        fill="#8A6520"
                                    ></polygon>
                                    <polygon
                                        points="{appState.squareSize},0 {appState.squareSize * (1 - squareInset / 100)},0 {0},{appState.squareSize * appState.squarePoint / 100} 0,{appState.squareSize}"
                                        fill="#D4A853"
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
    <Slider min={30} max={100} label="Größe"        bind:value={appState.squareSize}/>
</div>
<div class="slider-row">
    <Slider min={0}  max={100} label="Spitzenhöhe" bind:value={appState.squarePoint}/>
    <Slider min={0}  max={100} label="Einzug"       bind:value={squareInset}/>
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