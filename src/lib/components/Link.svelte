<script lang="ts">
	let { href, children } = $props();
</script>

<a href={href} class="text-link hover:underline">{@render children?.()}</a>