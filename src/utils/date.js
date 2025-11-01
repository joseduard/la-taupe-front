const date = {
  convertTimestampToHoursMinutes: (timestamp) => {
    const eventHours = new Date(timestamp).getHours();
    let eventMinutes = new Date(timestamp).getMinutes();
    if (eventMinutes == 0) eventMinutes = '00';
    const time = eventHours + 'h' + eventMinutes;
    return time;
  },
  convertTimestampToDayMonth: (timestamp) => {
    const month = new Date(timestamp).getMonth();
    const day = new Date(timestamp).getDate();

    const date = day + '/' + (month + 1);
    return date;
  },
};

export default date;
