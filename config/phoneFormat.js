const normalizePhone = (val) => {
    if (val === undefined || val === null) return val
    let p = String(val).trim()
    p = p.replace(/\D/g, "")
    if (p.length === 10) return `+91${p}`
    if (p.length > 10 && !p.startsWith("+")) return `+${p}`
    return p
}

module.exports = normalizePhone