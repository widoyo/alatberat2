<script lang="ts">
    import { enhance } from '$app/forms';
    import type { ActionData } from './$types';
    let { form }: { form: ActionData } = $props();
    import { page } from '$app/stores';

    const nextPath = $derived($page.url.searchParams.get('next') || '/');
</script>

<div class="hero bg-base-200 min-h-screen">
  <div class="hero-content flex-col lg:flex-row-reverse">
    <div class="text-center lg:text-left">
      <h1 class="text-5xl font-bold">Login</h1>
    </div>
    <div class="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div class="card-body">
      <form method="POST" action="?/login" use:enhance>
      <input type="hidden" name="next" value={nextPath} />
        <fieldset class="fieldset">
          <label for="username" class="label">Username</label>
          <input type="text" name="username" class="input" placeholder="Username" id="username" />
          <label for="password" class="label">Password</label>
          <input type="password" name="password" class="input" placeholder="Password" id="password" />
          <div></div>
          <button class="btn btn-neutral mt-4">Login</button>
        </fieldset>
        </form>
      </div>
    </div>
  </div>
</div>