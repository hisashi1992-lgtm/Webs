export function cityDoubleTap() {
  let last;
  return (city, event, time) => {
    if (!city) {
      last = null;
      return false;
    }
    const { pointerType, clientX, clientY } = event;
    if (
      last?.city === city &&
      last.pointerType === pointerType &&
      time - last.time <= 420 &&
      Math.hypot(clientX - last.clientX, clientY - last.clientY) <= 28
    ) {
      last = null;
      return !!city.pick(clientX, clientY);
    }
    last = { city, time, pointerType, clientX, clientY };
    return false;
  };
}
