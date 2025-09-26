<!--
 @component
 This component holds the buttons and logic for our signup/login/logout
 functionality. We're keeping the button UI and function logic in the same file
 for the sake of simplicity. This component is then imported and used in the
 `$lib/components/ui/Header.svelte` component, which in turn is placed on the
 page in the `/src/routes/+layout.svelte` file.

 In its bare state, all the buttons will always show, and there's no actual
 logging in, signing up, etc. taking place. Maybe you want to integrate some
 browser wallet, a smart wallet, or some other means of authenticating users
 with a Stellar account. Might I recommend the Stellar Wallets Kit? It's pretty
 awesome! https://stellarwalletskit.dev

 We do provide some toast logic for informing users of errors, but you can
 modify/delete that as you see fit.
-->

<script lang="ts">
    import { onMount } from 'svelte';
    import { getAddress, isAllowed, isConnected, requestAccess } from '@stellar/freighter-api';
    import { Popover } from '@skeletonlabs/skeleton-svelte';

    // We're using toasts to display errors to the user. We're not doing much
    // error _handling_, though. So, use whatever techniques you see fit.
    import { toaster } from '$lib/toaster';

    import { copyToClipboard } from '$lib/utils';
    import Truncated from '$lib/components/ui/Truncated.svelte';

    import ChevronDown from 'lucide-svelte/icons/chevron-down';
    import LogOut from 'lucide-svelte/icons/log-out';
    import Copy from 'lucide-svelte/icons/copy';

    let openState = $state(false);

    onMount(async () => {
        const isAppAllowed = await isAllowed();
        if (isAppAllowed.isAllowed) {
            const { address } = await getAddress();
            userAddress = address;
        }
    });

    let userAddress = $state('');

    async function connectWallet() {
        const isAppConnected = await isConnected();
        if (!isAppConnected.isConnected) {
            toaster.error({
                title: 'Wait a Second',
                description: 'Please install the Freighter browser extension first.',
            });
            return;
        }

        const { address } = await requestAccess();
        userAddress = address;
    }

    async function disconnectWallet() {
        userAddress = '';
    }
</script>

<div class="flex space-x-1 md:space-x-2">
    {#if userAddress}
        <Popover
            open={openState}
            onOpenChange={(e) => (openState = e.open)}
            positioning={{ placement: 'bottom-end' }}
            triggerBase="btn preset-filled-success-500"
            contentBase="card bg-surface-200-800 p-4 space-y-2 max-w-[250px]"
            zIndex="10"
        >
            {#snippet trigger()}
                <Truncated text={userAddress} />
                <ChevronDown />
            {/snippet}
            {#snippet content()}
                <button
                    class="btn preset-tonal-surface w-full"
                    onclick={() => copyToClipboard(userAddress)}
                >
                    <span>Copy Address</span>
                    <Copy />
                </button>
                <button class="btn preset-tonal-error w-full" onclick={disconnectWallet}>
                    <span>Disconnect</span>
                    <LogOut />
                </button>
            {/snippet}
        </Popover>
    {:else}
        <button class="btn preset-filled-primary-500" onclick={connectWallet}>
            Connect Wallet
        </button>
    {/if}
</div>
