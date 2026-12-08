from pathlib import Path
import shutil, xml.etree.ElementTree as ET
root=Path("android/app/src/main")
ns="http://schemas.android.com/apk/res/android"
ET.register_namespace("android",ns)
a=lambda s:"{"+ns+"}"+s
manifest=root/"AndroidManifest.xml"
tree=ET.parse(manifest)
m=tree.getroot()
for permission in ("CAMERA","RECORD_AUDIO","POST_NOTIFICATIONS","FOREGROUND_SERVICE","FOREGROUND_SERVICE_CAMERA","FOREGROUND_SERVICE_MICROPHONE","WAKE_LOCK","USE_BIOMETRIC"):
    ET.SubElement(m,"uses-permission",{a("name"):"android.permission."+permission})
ET.SubElement(m,"uses-feature",{a("name"):"android.hardware.camera",a("required"):"true"})
app=m.find("application")
app.set(a("label"),"LifeLog")
app.set(a("allowBackup"),"false")
app.set(a("icon"),"@drawable/lifelog_icon")
ET.SubElement(app,"service",{a("name"):".RecorderService",a("exported"):"false",a("foregroundServiceType"):"camera|microphone",a("stopWithTask"):"false"})
tree.write(manifest,encoding="utf-8",xml_declaration=True)
res=root/"res"/"drawable-nodpi"
res.mkdir(parents=True,exist_ok=True)
shutil.copyfile("web/icons/Icon-512.png",res/"lifelog_icon.png")
dest=root/"kotlin"/"com"/"lifelog"/"lifelog_preview"
dest.mkdir(parents=True,exist_ok=True)
for f in Path("native").glob("*.kt"):
    shutil.copyfile(f,dest/f.name)
gradle=Path("android/app/build.gradle.kts")
s=gradle.read_text()
assert "minSdk = flutter.minSdkVersion" in s
gradle.write_text(s.replace("minSdk = flutter.minSdkVersion","minSdk = 29"))
