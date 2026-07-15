<!--
  PresetSwitcher.svelte
  Zeigt mehrere Farb-Presets (hue/lightness/chroma Bereiche) nebeneinander an.
  Klick auf eine Kachel übernimmt die Werte in die gebundenen Slider-States.
-->
<script>
    let {
        presets = [],
        hueMin = $bindable(),
        hueMax = $bindable(),
        lightnessMin = $bindable(),
        lightnessMax = $bindable(),
        chromaMin = $bindable(),
        chromaMax = $bindable(),
    } = $props();

    let selectedIndex = $state(0);

    function selectPreset(index) {
        selectedIndex = index;
        const p = presets[index];
        hueMin = p.hueMin;
        hueMax = p.hueMax;
        lightnessMin = p.lightnessMin;
        lightnessMax = p.lightnessMax;
        chromaMin = p.chromaMin;
        chromaMax = p.chromaMax;
    }
</script>

<div class="slider">
    <div class="label">Farbvorlagen</div>
    <div class="preset-row">
        {#each presets as preset, index}
            <button
                aria-label="Preset {index + 1}"
                class="thumb preset-thumb {index === selectedIndex ? 'selected' : ''}"
                onclick={() => selectPreset(index)}
            >
                {index + 1}
            </button>
        {/each}
    </div>
</div>

<style>
    .slider {
        width: 100%;
        margin-bottom: 1rem;
    }
    .label {
        font-size: 0.75rem;
        margin-bottom: 0.3rem;
        color: #ccc;
    }
    .preset-row {
        display: flex;
        gap: 4px;
    }
    .thumb {
        position: relative;
        width: 100px;
        height: 40px;
        background: #666;
        border: 1px solid #888;
        border-radius: 4px;
        font-variant-numeric: tabular-nums;
        text-align: center;
        line-height: 18px;
        color: #fff;
        font-size: 0.75rem;
        user-select: none;
        cursor: pointer;
        padding: 0;
    }
    .thumb.selected {
        background: #888;
        border-color: #fff;
    }
</style>