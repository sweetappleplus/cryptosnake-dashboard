export const redirect = (url = '', target = '_self') => {
    return window.open(url, target)
}
