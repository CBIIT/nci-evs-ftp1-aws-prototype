export async function fetchEvsDownload(prefix) {
    const serverUrl = import.meta.env.VITE_SERVER_URL;
    const url = new URL(serverUrl);
    if (prefix && prefix.length > 0) {
        url.searchParams.set('folder', prefix);
    }
    const response = await fetch(url);
    const resData = await response.json();

    if (!response.ok) {
        console.error(response.error);
    }

    return resData;
}