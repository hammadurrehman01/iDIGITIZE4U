export function getBrowser(userAgent) {
  if (/MSIE|Trident/.test(userAgent)) {
    return "Internet Explorer";
  } else if (/Firefox/.test(userAgent)) {
    return "Mozilla Firefox";
  } else if (/Chrome/.test(userAgent) && /Safari/.test(userAgent)) {
    return "Google Chrome";
  } else if (/Opera Mini/.test(userAgent)) {
    return "Opera Mini";
  } else if (/Opera/.test(userAgent)) {
    return "Opera";
  } else if (/Safari/.test(userAgent)) {
    return "Safari";
  } else {
    return "Unknown Browser";
  }
}

export function getOS(userAgent) {
  if (/Windows NT/.test(userAgent)) {
    return "Windows";
  } else if (/Macintosh|Mac OS X/.test(userAgent)) {
    return "MacOS";
  } else if (/Linux/.test(userAgent)) {
    return "Linux";
  } else if (/Android/.test(userAgent)) {
    return "Android";
  } else if (/iPhone|iPad|iPod/.test(userAgent)) {
    return "iOS";
  } else {
    return "Unknown OS";
  }
}

export function getDeviceType(userAgent) {
  if (
    /Mobile|Android|iPhone|iPod|Windows Phone|IEMobile|BlackBerry|Opera Mini/i.test(
      userAgent
    )
  ) {
    return "Mobile";
  } else if (
    /Tablet|iPad|Nexus 7|Nexus 10|Kindle Fire|PlayBook/i.test(userAgent)
  ) {
    return "Tablet";
  } else {
    return "Desktop";
  }
}
