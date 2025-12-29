package com.task8_backgroundservices;
import android.util.Log;        // for Log
import java.util.Date;          // for Date

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Intent;
import android.content.Context;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class AlarmModule extends ReactContextBaseJavaModule {
    private final ReactApplicationContext reactContext;
    // 🔥 Add this static variable
    public static ReactApplicationContext staticReactContext;
    public AlarmModule(ReactApplicationContext context) {
        super(context);
        reactContext = context;
           staticReactContext = context;   // assign here
    }

    @Override
    public String getName() {
        return "AlarmModule";
    }

@ReactMethod
public void scheduleAlarm(double timestamp, int requestCode) {
    AlarmManager alarmManager = (AlarmManager) reactContext.getSystemService(Context.ALARM_SERVICE);
    Intent intent = new Intent(reactContext, AlarmReceiver.class);
       intent.putExtra("requestCode", requestCode);  // pass requestCode to receiver
    PendingIntent pendingIntent = PendingIntent.getBroadcast(
        reactContext,
        requestCode,
        intent,
        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
    );

    if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.S) {
        alarmManager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, (long) timestamp, pendingIntent);
    } else {
        alarmManager.setExact(AlarmManager.RTC_WAKEUP, (long) timestamp, pendingIntent);
    }

    Log.d("AlarmModule", "Alarm scheduled at: " + new Date((long)timestamp).toString() + " with requestCode: " + requestCode);
}


@ReactMethod
public void cancelAlarm(int requestCode) {
    AlarmManager alarmManager = (AlarmManager) reactContext.getSystemService(Context.ALARM_SERVICE);
    Intent intent = new Intent(reactContext, AlarmReceiver.class);
    PendingIntent pendingIntent = PendingIntent.getBroadcast(
        reactContext,
        requestCode,
        intent,
        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
    );

    alarmManager.cancel(pendingIntent);
    Log.d("AlarmModule", "Alarm cancelled with requestCode: " + requestCode);
}

}
