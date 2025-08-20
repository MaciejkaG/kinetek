<script>
	import Link from '$lib/components/Link.svelte';
	import Logo from '$lib/components/Logo.svelte';
</script>

<div class="flex h-screen flex-wrap">
	<section class="flex w-full sm:w-xl max-w-full flex-col justify-center">
		<Logo />
		<p class="text-right italic">Bike, smarter</p>
	</section>
	<div class="flex flex-1 flex-col">
		<nav class="flex flex-1 items-center justify-center gap-6">
			<Link href="/about">About</Link>
			<Link href="/docs">Docs</Link>
			<Link href="/contact">Contact</Link>
		</nav>
    <footer>
      <p class="text-center text-sm text-discreet">Copyright © {new Date().getFullYear()} mcjk. All rights reserved.</p>
    </footer>
	</div>
</div>
