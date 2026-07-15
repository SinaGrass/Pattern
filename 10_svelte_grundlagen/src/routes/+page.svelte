<script>
    import { slide } from 'svelte/transition';
    import Header from '$lib/components/Header.svelte';
    import Footer from '$lib/components/Footer.svelte';

    import Pattern1  from '$lib/components/Pattern1.svelte';
    import Pattern2  from '$lib/components/Pattern2.svelte';
    import Pattern3  from '$lib/components/Pattern3.svelte';
    import Pattern4 from '$lib/components/Pattern4.svelte';
    import Pattern5 from '$lib/components/Pattern5.svelte';   
    
    let patterns = [
        {
            name: 'Versatz',
            component: Pattern1,
            description: 'Mit dem Versatz-Regler lässt sich jedes zweite Modul so weit verkleinern, dass es optisch verschwindet – in die andere Richtung entsteht stattdessen ein neues Modul. Es wirkt, als würden sich die Module drehen und dabei verschwinden oder neu entstehen.'
        },
        {
            name: 'Öffnung & Einzug',
            component: Pattern2,
            description: 'Die Spitzenhöhe verschiebt den Treffpunkt der beiden mittleren Flächen nach oben oder unten – dadurch öffnet und schließt sich die Form wie ein Mund. Der Einzug zieht die beiden Flächen nach innen.'
        },
        {
            name: 'Mittelpunkt verschieben',
            component: Pattern3,
            description: 'Zusätzlich zu Größe, Versatz und Spitzenhöhe lässt sich hier der Mittelpunkt der beiden inneren Flächen entlang der beiden Diagonalachsen frei verschieben.'
        },
        {
            name: 'Rotation',
            component: Pattern4,
            description: 'Die Rotation dreht jedes zweite Modul in die eine, die übrigen Module in die entgegengesetzte Richtung. Die dabei entstehenden Lücken werden automatisch mit verzerrten Varianten desselben Moduls gefüllt, sodass die Fläche lückenlos bleibt.'
        },
        {
            name: 'Farbgestaltung',
            component: Pattern5,
            description: 'Über die drei Farbvorlagen lassen sich fertige, aufeinander abgestimmte Farbwelten auswählen. Der 3D-Effekt ordnet die Farben stattdessen nach ihrer Helligkeit so an, wie es bei echtem Lichteinfall der Fall wäre. Über Farbton-, Helligkeits- und Sättigungsbereich lässt sich die Farbgebung darüber hinaus frei anpassen.'
        }

    ];

    let selectedPattern = $state(0);
    let SelectedPattern = $derived(patterns[selectedPattern].component);
</script>

<div class="app-container">
    <Header />

    <main class="app-main">
        <div class="sidebar-left">
            {#each patterns as pattern, index}
                <button
                    class="sidebar-left-item"
                    class:selected={selectedPattern === index}
                    onclick={() => (selectedPattern = index)}
                >
                    {pattern.name}
                    {#if selectedPattern === index}
                        <div transition:slide class="sidebar-left-description">{pattern.description}</div>
                    {/if}
                </button>
            {/each}
        </div>

        <SelectedPattern />
    </main>

    <Footer />
</div>

<style>
    .sidebar-left {
        display: flex;
        width: 350px;
        flex-direction: column;
        background: #1c1c1c;
        border-right: 1px solid #353535;
        padding-top: 30px;
        color: #fff;
    }
    .sidebar-left-item {
        background: none;
        color: #888;
        border: none;
        cursor: pointer;
        text-align: left;
        font-size: 0.9rem;
        width: 100%;
        padding: 10px 20px 10px 20px;
        border-top: 1px solid #333;
        letter-spacing: 0.02rem;
    }
    .sidebar-left-item:last-child {
        border-bottom: 1px solid #333;
    }
    .sidebar-left-item:hover {
        color: #aaa;
    }
    .sidebar-left-item.selected {
        color: #ddd;
    }
    .sidebar-left-description {
        font-size: 0.7rem;
        color: #aaa;
        margin-top: 0.5rem;
        line-height: 1.4;
    }
</style>