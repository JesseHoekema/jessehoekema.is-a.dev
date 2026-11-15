<script lang="ts">
    const { data } = $props();

    function truncateDescription(description: string, maxWords = 33) {
        const words = description.split(" ");
        if (words.length <= maxWords) return description;
        return words.slice(0, maxWords).join(" ") + "...";
    }
</script>

<svelte:head>
    <title>Projects - Jesse Hoekema</title>
    <meta
        name="title"
        content="Projects - Jesse Hoekema - Fullstack Developer"
    />
    <meta
        name="description"
        content="Nothing To Worry About Just My Personal Site"
    />
    <meta
        property="og:title"
        content="Projects - Jesse Hoekema - Fullstack Developer"
    />
    <meta
        property="og:description"
        content="This Is Just My Personal Site :)"
    />
    <meta property="og:type" content="website" />
</svelte:head>

<a href="/" class="back">&lt;&lt; Back</a>

<div class="projects-container">
    <h1 class="title proj-title">Projects</h1>
    <div class="repo-grid">
        {#each data.projects as project}
            <a href={project.link} class="repo-card">
                <h2 class="title">{project.title}</h2>
                <p class="description">
                    {truncateDescription(project.description)}
                </p>
            </a>
        {/each}
    </div>
</div>

<style>
    .projects-container {
        max-width: 1400px;
        margin: 0 auto;
        padding: 40px 20px;
    }

    .proj-title {
        font-size: 40px;
        text-align: center;
        margin-bottom: 40px;
    }

    .repo-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 25px;
        justify-content: center;
        width: 100%;
    }

    .repo-card {
        display: block;
        background-color: var(--project-background);
        text-align: left;
        text-decoration: none;
        width: 290px;
        min-height: 170px;
        padding-bottom: 12px;
        border-radius: 24px;
        box-sizing: border-box;
        transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        box-shadow:
            rgba(255, 255, 255, 0.1) 0px 1px 1px 0px inset,
            rgba(0, 0, 0, 0.3) 0px 6px 12px -6px;
    }

    .repo-card:hover {
        transform: translateY(-2px);
        box-shadow:
            rgba(255, 255, 255, 0.1) 0px 1px 1px 0px inset,
            rgba(0, 0, 0, 0.3) 0px 15px 19px -6px;
    }

    .repo-card:focus-visible,
    .back:focus-visible {
        outline: 2px solid var(--title-color);
        outline-offset: 2px;
    }

    .repo-card .title {
        padding-top: 10px;
        padding-left: 15px;
        padding-right: 15px;
        font-size: 20px;
        overflow-wrap: anywhere;
    }

    .repo-card .description {
        padding-left: 15px;
        padding-right: 15px;
        color: var(--project-des);
        line-height: 1.5;
    }

    .back {
        position: fixed;
        left: 0;
        top: 0;
        z-index: 10;
        padding: 7px 10px;
        border-bottom-right-radius: 7px;
        background: var(--project-background);
        color: var(--title-color);
        text-decoration: underline;
    }

    @media (max-width: 768px) {
        .projects-container {
            padding: 40px 10px 20px;
        }

        .proj-title {
            font-size: 32px;
            margin-bottom: 30px;
        }

        .repo-grid {
            gap: 15px;
        }

        .repo-card {
            width: 100%;
        }
    }
</style>
