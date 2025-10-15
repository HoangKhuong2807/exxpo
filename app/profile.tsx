import { View, Text, StyleSheet as RNStyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { useLocalSearchParams, router } from "expo-router";
import ProfileCard from "../src/components/ProfileCard";
import Button from "../src/components/Button";
import { useThemeContext } from "../src/contexts/ThemeContext";

export default function ProfileScreen() {
  const { colors } = useThemeContext();
  const { name: pName, bio: pBio } = useLocalSearchParams<{
    name?: string;
    bio?: string;
  }>();
  const [name, setName] = useState("Hoang Khuong");
  const [bio, setBio] = useState(" QE180164. Software developer learning React Native.");
  const [avatar] = useState(
    "https://scontent.fsgn2-5.fna.fbcdn.net/v/t39.30808-6/490320401_4061285407523732_7561525401420490993_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=L0Cgqda6_7wQ7kNvwFppMPy&_nc_oc=AdkIdxkO0t_GYQolgqnPc93KCI68edQ-yvNFAOANWTERmG3kg3q1rnInbS0aFCJP5ng&_nc_zt=23&_nc_ht=scontent.fsgn2-5.fna&_nc_gid=nCGacYYtXStQ9-z0lkMang&oh=00_Afd_c504OBoxq1aPa82d8fmSlXzGAgMthydk46WdNp6noQ&oe=68F4F870"
  );

  useEffect(() => {
    if (typeof pName === "string" && pName) setName(pName);
    if (typeof pBio === "string" && pBio) setBio(pBio);
  }, [pName, pBio]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headingRow}>
        <Text style={[styles.header, { color: colors.text }]}>My Profile</Text>
        <View style={[styles.headerAccent, { backgroundColor: colors.accent.purple }]} />
      </View>

      <ProfileCard name={name} bio={bio} avatar={avatar} />

      <View style={styles.btnRow}>
        <Button
          title="Edit Profile"
          onPress={() =>
            router.push({ pathname: "/edit-profile", params: { name, bio } })
          }
        />
        <Button
          title="Settings"
          onPress={() => router.push("/settings")}
          style={{ marginTop: 10, borderWidth: 1, borderColor: colors.accent.teal, backgroundColor: 'transparent' }}
        />
      </View>
    </View>
  );
}

const styles = RNStyleSheet.create({
  container: { flex: 1, padding: 20, gap: 16 },
  headingRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  header: { fontSize: 22, fontWeight: '900' },
  headerAccent: { height: 8, width: 36, borderRadius: 6 },
  btnRow: { marginTop: 12 },
});
