# My notes

## refreshQueue (11-26)
- what it does: it uses .then to make every task wait for the previous one to finish before the next one starts running
- what it prevents: a race condition, when 2 calls accidentally run at once. both read the same old session, so the time gets double counted
- example: we try to update the time, but it runs twice, so the same stretch of time gets added twice and today's total jumps
- errors: when one task throws, the console shows the error (.catch) and everything else in the queue keeps running

## storage.session + the two timestamps (11-27)
- why storage.session, not a normal variable: Normal variables only exist under the scope of the service worker, and the service worker resets every 30 seconds w/ no events, so we need a session variable to capture the occurences that need to exist for longer periods of time
- what sessionStartTime is for: When the current "session" was started, this never moves as its always just the difference between the current moment, and now is always calculated by using the diff between date now and the start time.
- what lastCheckpointTime is for: updates on checkpoint, refresh, and stop, adds all the saved time to the storage and starts again from 0
- the bug with only one timestamp: If one timestamp did both jobs, the checkpoint would move it to now every minute, so "Now" would max out at one minute and reset (the v1 bug "Now reset every minute")

## await ordering (11-27)
- await on line 142 makes the checkpoint fully finish before refreshSession keeps going and makes the new session, so we dont get a race where we dont know what happens first
- without it, bug A: the checkpoint reads the new session, and since its lastCheckpointTime is now, the elapsed time is 0, so the old sites time just gets lost
- without it, bug B: the checkpoint reads the old session and then saves that old copy back over the new one, so the new sites time goes to the old site and the overlay shows 00:00
- a lost update is when an old copy gets written over newer data, bug B is one
- (claude cleaned this note up on 11-28 because my first version mixed up bug A and B. rewrite it in my own words later)

## WindowIdNone + queueStop
- WindowIDNone means there is not a chrome window in focus 
- queue Stop checkpoints the session and then deletes the session, essentially stopping the current ongoigns of everything, although the totals in local storage stays  
- order matters because if the deletion happens before the checkpoint, then the get curr session returns null so the checkpoint returns early, meaning the up to 60 seconds gets lost.  All the time being tracked since the last checkpoint just gets lost :( 

## message passing (11-28)
Essentially like text messaging, overlay asks for info from the timer wtv so every second it updates, it does so by making overlay wait till it fully runs and then it returns the new amt of time. nothing counts up, background works it out fresh each time.

The overlay asks background js and that wakesup background to acc do its thing, it sends teh domain name so everyone knows that site to look at, returning true means the await thing can run without the other end finishing its thing, as it knows to keep waiting for the other thing to finish so that it can get the info it needs to put on the overlay

- the now timer = now minus sessionStartTime
- todays total = whats saved + (now minus lastCheckpointTime). asking only reads it, checkpoints are what move it
- without return true the screen just freezes on what it already showed (00:00 on a fresh page)
