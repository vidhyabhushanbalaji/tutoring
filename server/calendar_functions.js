const { google } = require('googleapis')
const config = require('./config.js')

const auth = new google.auth.JWT({
    email: config.GOOGLE_CLIENT_EMAIL,
    key: config.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    scopes: ['https://www.googleapis.com/auth/calendar'],
});

const calendar = google.calendar({ version : 'v3', auth})

// TODO : double check logic around how the time is chosen
async function addLessonToCalendar(lesson, calendarID) {
    const created = await calendar.events.insert({
        auth: auth,
        calendarId: calendarID,
        requestBody: {
            summary: "HelpMeTutor: "+lesson.title,
            description: `https://helpmetutor.vercel.app/student/${lesson.clientlink}/`,
            start: { dateTime: lesson.lessontime+":00", timeZone: 'Europe/London' },
            end: { dateTime: (new Date(new Date(lesson.lessontime).getTime()+60*60*1000)).toLocaleString('sv-SE', { timeZone: 'Europe/London' }).replace(' ', 'T'), timeZone: 'Europe/London' },
        },
    });
    return created.data.id;
}

async function updateCalendarEvent(eventID, calendarID, changes) {
    if (changes.lessontime && changes.title){
    const update = await calendar.events.patch({
        calendarId: calendarID,
        eventId: eventID,
        requestBody: {
            summary: "HelpMeTutor: "+changes.title,
            start: { dateTime: changes.lessontime+":00", timeZone: 'Europe/London' },
            end: { dateTime: (new Date(new Date(changes.lessontime).getTime()+60*60*1000)).toLocaleString('sv-SE', { timeZone: 'Europe/London' }).replace(' ', 'T'), timeZone: 'Europe/London' },
        }
    })}
    else{
        if (changes.lessontime){
            const update = await calendar.events.patch({
            calendarId: calendarID,
            eventId: eventID,
            requestBody: {
                start: { dateTime: changes.lessontime+":00", timeZone: 'Europe/London' },
                end: { dateTime: (new Date(new Date(changes.lessontime).getTime()+60*60*1000)).toLocaleString('sv-SE', { timeZone: 'Europe/London' }).replace(' ', 'T'), timeZone: 'Europe/London' },
            }
        })
        }
        else{
            const update = await calendar.events.patch({
            calendarId: calendarID,
            eventId: eventID,
            requestBody: {
                summary: "HelpMeTutor: "+changes.title,
            }
        })}
    }
    return;
}
 
async function removeLesson(calendarID, eventID){
    await calendar.events.delete({
        calendarId: calendarID,
        eventId: eventID,
    });
}


module.exports = { addLessonToCalendar, updateCalendarEvent, removeLesson }

/** 
async function runTestUpdate(){
    const calendarID = "a504202f67e40334757f402dc523dee60aef22750e7a2f986536d8b48ed518bd@group.calendar.google.com";
    const eventID = "gl3c0790e8pdnpg1esavdoef94";
    const changes={title:"with ID with an edit even more", }
    updateCalendarEvent(eventID, calendarID, changes);
}
runTestUpdate();


 async function runTest(lesson) {
    console.log(JSON.stringify(config.GOOGLE_CLIENT_EMAIL))
    //console.log("start of function")
    const created = await calendar.events.insert({
        auth: auth,
        calendarId: (config.CALENDAR_ID),
        requestBody: {
            summary: "HelpMeTutor: "+lesson.title,
            description: `helpmetutor.vercel.app/student/${lesson.clientlink}/`,
            start: { dateTime: lesson.lessontime+":00", timeZone: 'Europe/London' },
            end: { dateTime: (new Date(new Date(lesson.lessontime).getTime()+60*60*1000)).toLocaleString('sv-SE', { timeZone: 'Europe/London' }).replace(' ', 'T'), timeZone: 'Europe/London' },
        },
    });
    console.log(created)
    return created.data;
};
    

/** 
runTest({
	"clientlink": "5",
	"complete": false,
	"lessontime": "2027-01-03T17:24",
	"paid": false,
	"price": "22.00",
	"title": "new lesson for fun"
});
*/
