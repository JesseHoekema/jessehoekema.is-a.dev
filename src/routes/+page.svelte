<script lang="ts">
    import { onMount } from "svelte";
    import ThemeToggle from "$lib/components/ThemeToggle.svelte";
    import Profile from "$lib/components/Profile.svelte";
    import Widgets from "$lib/components/Widgets.svelte";
    import About from "$lib/components/About.svelte";
    import Skills from "$lib/components/Skills.svelte";
    import Projects from "$lib/components/Projects.svelte";
    import Contact from "$lib/components/Contact.svelte";
    import Donate from "$lib/components/Donate.svelte";
    import type { PageData } from "./$types";
    import type { Track } from "$lib/types";

    export let data: PageData;

    let track: Track | null = data.track;
    let codingSession: string = data.codingSession;
    let status: string = data.status;
    let usernameText: string = data.usernameText;

    let nowPlaying = false;

    onMount(() => {
        const source = new EventSource("/api/now-playing");

        source.onmessage = (event) => {
            const current = JSON.parse(event.data);
            nowPlaying = current !== null;
            // When playback stops, keep showing the last track.
            if (current) track = current;
        };

        // The browser reconnects by itself; until then we can't claim it's live.
        source.onerror = () => (nowPlaying = false);

        return () => source.close();
    });
</script>

<svelte:head>
    <title>Jesse Hoekema - Fullstack Developer</title>
    <meta name="title" content="Jesse Hoekema - Fullstack Developer" />
    <meta
        name="description"
        content="Nothing To Worry About Just My Personal Site"
    />
    <meta property="og:title" content="Jesse Hoekema - Fullstack Developer" />
    <meta
        property="og:description"
        content="This Is Just My Personal Site :)"
    />
    <meta property="og:type" content="website" />
</svelte:head>

<div class="fixed right-[10px] top-[10px]">
    <ThemeToggle />
</div>

<div class="main">
    <Profile />
    <Widgets {track} {nowPlaying} {codingSession} {status} {usernameText} />
    <About />
    <Skills />
    <Projects />
    <Contact />
    <Donate />
</div>
