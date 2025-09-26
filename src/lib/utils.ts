export function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text).then(() => console.log('data copied to clipboard:', text));
}
