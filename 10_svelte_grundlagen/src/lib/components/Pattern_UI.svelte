<script>
import Slider from '$lib/ui/Slider.svelte';
  console.log(Array(10));

  let squareSize = $state(50);
  let squareGap = $state(0);
  let squarePoint = $state(0);

  function getTransform(xi, yi) {
    const x = xi * squareSize + xi* squareGap;
    const y = yi * squareSize + yi * squareGap;

    return `translate(${x}, ${y})`;
  }


 function getColor(xi, yi) {
        if (xi% 2 == 0 && yi% 2 == 0) return '#6C7B8B';
        else if (xi% 2 == 0 && yi% 2 == 0) return '#6C7B8B';
        else if (xi% 2 == 0 && yi% 2 == 1) return '#6C7B8B';
        else if (xi% 2 == 0 && yi% 2 == 1) return '#6C7B8B';
    }

</script>

<div class="svg-container">
  <svg class="svg-canvas" viewBox="0 0 1000 1000">
    {#each Array(10) as _, yi}
      {#each Array(10) as _, xi}
      <polygon 
        transform={getTransform(xi, yi)} 
        fill={getColor(xi, yi)}
        points="{squarePoint},0 {squareSize - squarePoint},0 {squareSize},{squareSize} 0,{squareSize}">
      </polygon>
      {/each}
    {/each}
  </svg>
</div>

<div class="sidebar-right">
    <Slider min={50} max={100} label="Width" bind:value={squareSize}/>
    <Slider min={0} max={10} label="Gap" bind:value={squareGap}/>
    <Slider min={0} max={25} label="SquarePoint" bind:value={squarePoint}/>
</div>




<!-- 
Was machen machen muss um einen Slider zu erstellen:

Slider erstellen in div class <sidebar-right> 
let Variable ertsellen oben
und die Variable in den points einfügen
 -->
