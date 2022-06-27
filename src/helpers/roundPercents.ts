const roundPercents = (value: number | string): string => {
    return Math.round(Number(value)) + '%'
}

export default roundPercents
