import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { JSX } from "react/jsx-runtime";

// Type definitions
interface FormData {
  // Section A: Demographic Information
  name: string;
  email: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  clubAffiliation: string;
  haveCoach: boolean;
  // Section B: Sports Background and Training Characteristics
  athleteDiscipline: string[];
  otherDiscipline: string;
  yearsOfExperience: number;
  weeklyTrainingDays: number;
  averageTrainingDuration: string;
  doRegularWarmUp: boolean;
  doRegularCoolDown: boolean;
  regularStretching: boolean;
  strengthExercises: boolean;
  trainingProgramDesigner: string;
  otherProgramDesigner: string;
  recentTrainingChanges: boolean;
  // Section C: Injury History
  isInjuryInLast6Months: boolean;
  injuryRegion: string;
  // Section D: Lifestyle and Psychosocial Factors
  isSleepingWell: boolean;
  balancedDiet: boolean;
  useSupplements: boolean;
  supplementDetails: string;
  pressureFromFamilyOrCoach: boolean;
  stressLevel: number;
  // Section E: Environment and Equipment
  facilities: number;
  surface: string;
  otherSurface: string;
  footwearAppropriateness: number;
  warmupCooldownSupervised: boolean;
}

interface BooleanOption {
  label: string;
  value: boolean;
}

interface LifestyleQuestion {
  label: string;
  state: boolean;
  setter: (value: boolean) => void;
}

type GenderOption = "Male" | "Female" | "Other";
type TrainingProgramDesigner = "Coach" | "Self" | "Other";
type SurfaceType = "Grass" | "Track" | "Road" | "Other";

export default function SetUp(): JSX.Element {
  // Section A: Demographic Information
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [gender, setGender] = useState<GenderOption | "">("");
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [clubAffiliation, setClubeAffiliation] = useState<string>("");
  const [haveCoach, setHaveCoach] = useState<boolean>(false);

  // Section B: Sports Background and Training Characteristics
  const [athleteDiscipline, setAthleteDiscipline] = useState<string[]>([]);
  const [otherDiscipline, setOtherDiscipline] = useState<string>("");
  const [yearsOfExperience, setYearsOfExperience] = useState<string>("");
  const [weeklyTrainingDays, setWeeklyTrainingDays] = useState<string>("");
  const [averageTrainingDuration, setAverageTrainingDuration] =
    useState<string>("");
  const [doRegularWarmUp, setDoRegularWarmUp] = useState<boolean>(false);
  const [doRegularCoolDown, setDoRegularCoolDown] = useState<boolean>(false);
  const [regularStretching, setRegularStretching] = useState<boolean>(false);
  const [strengthExercises, setStrengthExercises] = useState<boolean>(false);
  const [trainingProgramDesigner, setTrainingProgramDesigner] = useState<
    TrainingProgramDesigner | ""
  >("");
  const [otherProgramDesigner, setOtherProgramDesigner] = useState<string>("");
  const [recentTrainingChanges, setRecentTrainingChanges] =
    useState<boolean>(false);

  // Section C: Injury History
  const [isInjuryInLast6Months, setIsInjuryInLast6Months] =
    useState<boolean>(false);
  const [injuryRegion, setInjuryRegion] = useState<string>("");

  // Section D: Lifestyle and Psychosocial Factors
  const [isSleepingWell, setIsSleepingWell] = useState<boolean>(false);
  const [balancedDiet, setBalancedDiet] = useState<boolean>(false);
  const [useSupplements, setUseSupplements] = useState<boolean>(false);
  const [supplementDetails, setSupplementDetails] = useState<string>("");
  const [pressureFromFamilyOrCoach, setPressureFromFamilyOrCoach] =
    useState<boolean>(false);
  const [stressLevel, setStressLevel] = useState<string>("");

  // Section E: Environment and Equipment
  const [facilities, setFacilities] = useState<string>("");
  const [surface, setSurface] = useState<SurfaceType | "">("");
  const [otherSurface, setOtherSurface] = useState<string>("");
  const [footwearAppropriateness, setFootwearAppropriateness] =
    useState<string>("");
  const [warmupCooldownSupervised, setWarmupCooldownSupervised] =
    useState<boolean>(false);

  // Form navigation
  const [currentSection, setCurrentSection] = useState<number>(0);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const sections: string[] = [
    "Demographics",
    "Sports Background",
    "Injury History",
    "Lifestyle",
    "Environment",
  ];

  const disciplineOptions: string[] = [
    "Sprints (100–400m)",
    "Middle distance (800m–1500m)",
    "Long distance (>1500m)",
    "Hurdles",
    "Jumps",
    "Throws",
    "Combined events (e.g., heptathlon)",
  ];

  const handleDisciplineToggle = (discipline: string): void => {
    setAthleteDiscipline((prev) =>
      prev.includes(discipline)
        ? prev.filter((d) => d !== discipline)
        : [...prev, discipline]
    );
  };

  const validateCurrentSection = (): boolean => {
    setError("");

    switch (currentSection) {
      case 0: // Demographics
        if (!name.trim()) {
          setError("Please enter your name");
          return false;
        }
        if (!email.trim() || !email.includes("@")) {
          setError("Please enter a valid email");
          return false;
        }
        if (!age.trim() || isNaN(Number(age)) || parseInt(age) < 1) {
          setError("Please enter a valid age");
          return false;
        }
        if (!gender) {
          setError("Please select your gender");
          return false;
        }
        if (!height.trim() || isNaN(Number(height)) || parseInt(height) < 1) {
          setError("Please enter a valid height in cm");
          return false;
        }
        if (!weight.trim() || isNaN(Number(weight)) || parseInt(weight) < 1) {
          setError("Please enter a valid weight in kg");
          return false;
        }
        break;

      case 1: // Sports Background
        if (athleteDiscipline.length === 0) {
          setError("Please select at least one athletic discipline");
          return false;
        }
        if (!yearsOfExperience.trim() || isNaN(Number(yearsOfExperience))) {
          setError("Please enter years of experience");
          return false;
        }
        if (!weeklyTrainingDays.trim() || isNaN(Number(weeklyTrainingDays))) {
          setError("Please enter weekly training days");
          return false;
        }
        if (!averageTrainingDuration.trim()) {
          setError("Please enter average training duration");
          return false;
        }
        if (!trainingProgramDesigner) {
          setError("Please specify who designs your training program");
          return false;
        }
        break;

      case 2: // Injury History
        if (isInjuryInLast6Months && !injuryRegion.trim()) {
          setError("Please specify the injury region");
          return false;
        }
        break;

      case 3: // Lifestyle
        if (
          !stressLevel.trim() ||
          isNaN(Number(stressLevel)) ||
          parseInt(stressLevel) < 1 ||
          parseInt(stressLevel) > 5
        ) {
          setError("Please enter stress level (1-5)");
          return false;
        }
        if (useSupplements && !supplementDetails.trim()) {
          setError("Please specify supplement details");
          return false;
        }
        break;

      case 4: // Environment
        if (
          !facilities.trim() ||
          isNaN(Number(facilities)) ||
          parseInt(facilities) < 1 ||
          parseInt(facilities) > 5
        ) {
          setError("Please rate training facilities (1-5)");
          return false;
        }
        if (!surface) {
          setError("Please select training surface");
          return false;
        }
        if (surface === "Other" && !otherSurface.trim()) {
          setError("Please specify other surface type");
          return false;
        }
        if (
          !footwearAppropriateness.trim() ||
          isNaN(Number(footwearAppropriateness)) ||
          parseInt(footwearAppropriateness) < 1 ||
          parseInt(footwearAppropriateness) > 5
        ) {
          setError("Please rate footwear appropriateness (1-5)");
          return false;
        }
        break;
    }
    return true;
  };

  const handleNext = (): void => {
    if (validateCurrentSection()) {
      if (currentSection < sections.length - 1) {
        setCurrentSection(currentSection + 1);
      } else {
        handleSignup();
      }
    }
  };

  const handlePrevious = (): void => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleSignup = async (): Promise<void> => {
    setLoading(true);
    setError("");

    try {
      // Collect all form data
      const formData: FormData = {
        // Section A
        name,
        email,
        age: parseInt(age),
        gender: gender as string,
        height: parseInt(height),
        weight: parseInt(weight),
        clubAffiliation,
        haveCoach,
        // Section B
        athleteDiscipline,
        otherDiscipline,
        yearsOfExperience: parseInt(yearsOfExperience),
        weeklyTrainingDays: parseInt(weeklyTrainingDays),
        averageTrainingDuration,
        doRegularWarmUp,
        doRegularCoolDown,
        regularStretching,
        strengthExercises,
        trainingProgramDesigner: trainingProgramDesigner as string,
        otherProgramDesigner,
        recentTrainingChanges,
        // Section C
        isInjuryInLast6Months,
        injuryRegion,
        // Section D
        isSleepingWell,
        balancedDiet,
        useSupplements,
        supplementDetails,
        pressureFromFamilyOrCoach,
        stressLevel: parseInt(stressLevel),
        // Section E
        facilities: parseInt(facilities),
        surface: surface as string,
        otherSurface,
        footwearAppropriateness: parseInt(footwearAppropriateness),
        warmupCooldownSupervised,
      };

      console.log("Registration data:", formData);

      // Here you would typically send the data to your backend API
      // await registerUser(formData);

      Alert.alert("Success", "Registration completed successfully!", [
        { text: "OK", onPress: () => router.push("/(tabs)/Home") },
      ]);
    } catch (error) {
      setError("Registration failed. Please try again.");
      console.error("Registration error:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderSection = (): JSX.Element | null => {
    switch (currentSection) {
      case 0: // Demographics
        return (
          <View className="space-y-4">
            <Text className="text-3xl font-hostGrotesk text-secondary mb-4">
              Demographic Information
            </Text>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Full Name
              </Text>
              <TextInput
                value={name}
                onChangeText={setName}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="Enter your full name"
                placeholderTextColor="#ccc"
              />
            </View>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Email
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="Enter your email"
                placeholderTextColor="#ccc"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Age
              </Text>
              <TextInput
                value={age}
                onChangeText={setAge}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="Enter your age"
                placeholderTextColor="#ccc"
                keyboardType="numeric"
              />
            </View>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Gender
              </Text>
              <View className="flex-row space-x-4">
                {(["Male", "Female", "Other"] as const).map((option) => (
                  <TouchableOpacity
                    key={option}
                    onPress={() => setGender(option)}
                    className={`p-3 rounded-full flex-1 ${gender === option ? "bg-secondary" : "bg-[#0d0c1b]"}`}
                  >
                    <Text
                      className={`text-center font-hostGrotesk ${gender === option ? "text-primary" : "text-white"}`}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Height (cm)
              </Text>
              <TextInput
                value={height}
                onChangeText={setHeight}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="Enter height in cm"
                placeholderTextColor="#ccc"
                keyboardType="numeric"
              />
            </View>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Weight (kg)
              </Text>
              <TextInput
                value={weight}
                onChangeText={setWeight}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="Enter weight in kg"
                placeholderTextColor="#ccc"
                keyboardType="numeric"
              />
            </View>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Club Affiliation
              </Text>
              <TextInput
                value={clubAffiliation}
                onChangeText={setClubeAffiliation}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="Enter your club affiliation"
                placeholderTextColor="#ccc"
              />
            </View>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Do you have a personal coach?
              </Text>
              <View className="flex-row space-x-4">
                {(
                  [
                    { label: "Yes", value: true },
                    { label: "No", value: false },
                  ] as BooleanOption[]
                ).map((option) => (
                  <TouchableOpacity
                    key={option.label}
                    onPress={() => setHaveCoach(option.value)}
                    className={`p-3 rounded-full flex-1 ${haveCoach === option.value ? "bg-secondary" : "bg-[#0d0c1b]"}`}
                  >
                    <Text
                      className={`text-center font-hostGrotesk ${haveCoach === option.value ? "text-primary" : "text-white"}`}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        );

      case 1: // Sports Background
        return (
          <View className="space-y-4">
            <Text className="text-3xl font-hostGrotesk text-secondary mb-4">
              Sports Background
            </Text>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Main Athletic Disciplines
              </Text>
              <View className="space-y-2">
                {disciplineOptions.map((discipline) => (
                  <TouchableOpacity
                    key={discipline}
                    onPress={() => handleDisciplineToggle(discipline)}
                    className={`p-3 rounded-lg ${athleteDiscipline.includes(discipline) ? "bg-secondary" : "bg-[#0d0c1b]"}`}
                  >
                    <Text
                      className={`font-hostGrotesk ${athleteDiscipline.includes(discipline) ? "text-primary" : "text-white"}`}
                    >
                      {discipline}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {athleteDiscipline.length > 0 && (
              <View>
                <Text className="text-lg font-hostGrotesk text-white mb-2">
                  Other Disciplines
                </Text>
                <TextInput
                  value={otherDiscipline}
                  onChangeText={setOtherDiscipline}
                  className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                  placeholder="Specify other disciplines"
                  placeholderTextColor="#ccc"
                />
              </View>
            )}

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Years of Experience
              </Text>
              <TextInput
                value={yearsOfExperience}
                onChangeText={setYearsOfExperience}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="Enter years of experience"
                placeholderTextColor="#ccc"
                keyboardType="numeric"
              />
            </View>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Weekly Training Days
              </Text>
              <TextInput
                value={weeklyTrainingDays}
                onChangeText={setWeeklyTrainingDays}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="Enter number of training days per week"
                placeholderTextColor="#ccc"
                keyboardType="numeric"
              />
            </View>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Average Session Duration
              </Text>
              <TextInput
                value={averageTrainingDuration}
                onChangeText={setAverageTrainingDuration}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="e.g., 2 hours 30 minutes"
                placeholderTextColor="#ccc"
              />
            </View>

            {(
              [
                {
                  label: "Do you do regular warm-up?",
                  state: doRegularWarmUp,
                  setter: setDoRegularWarmUp,
                },
                {
                  label: "Do you do regular cool-downs?",
                  state: doRegularCoolDown,
                  setter: setDoRegularCoolDown,
                },
                {
                  label: "Do you perform stretching regularly?",
                  state: regularStretching,
                  setter: setRegularStretching,
                },
                {
                  label: "Do you perform strength/conditioning exercises?",
                  state: strengthExercises,
                  setter: setStrengthExercises,
                },
                {
                  label: "Recent training changes in the last 3 months?",
                  state: recentTrainingChanges,
                  setter: setRecentTrainingChanges,
                },
              ] as LifestyleQuestion[]
            ).map((item, index) => (
              <View key={index}>
                <Text className="text-lg font-hostGrotesk text-white mb-2">
                  {item.label}
                </Text>
                <View className="flex-row space-x-4">
                  {(
                    [
                      { label: "Yes", value: true },
                      { label: "No", value: false },
                    ] as BooleanOption[]
                  ).map((option) => (
                    <TouchableOpacity
                      key={option.label}
                      onPress={() => item.setter(option.value)}
                      className={`p-3 rounded-full flex-1 ${item.state === option.value ? "bg-secondary" : "bg-[#0d0c1b]"}`}
                    >
                      <Text
                        className={`text-center font-hostGrotesk ${item.state === option.value ? "text-primary" : "text-white"}`}
                      >
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Who designs your training program?
              </Text>
              <View className="space-y-2">
                {(["Coach", "Self", "Other"] as const).map((option) => (
                  <TouchableOpacity
                    key={option}
                    onPress={() => setTrainingProgramDesigner(option)}
                    className={`p-3 rounded-full ${trainingProgramDesigner === option ? "bg-secondary" : "bg-[#0d0c1b]"}`}
                  >
                    <Text
                      className={`text-center font-hostGrotesk ${trainingProgramDesigner === option ? "text-primary" : "text-white"}`}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {trainingProgramDesigner === "Other" && (
              <View>
                <Text className="text-lg font-hostGrotesk text-white mb-2">
                  Specify Other
                </Text>
                <TextInput
                  value={otherProgramDesigner}
                  onChangeText={setOtherProgramDesigner}
                  className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                  placeholder="Specify who designs your program"
                  placeholderTextColor="#ccc"
                />
              </View>
            )}
          </View>
        );

      case 2: // Injury History
        return (
          <View className="space-y-4">
            <Text className="text-3xl font-hostGrotesk text-secondary mb-4">
              Injury History (Past 6 Months)
            </Text>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Have you had any injuries in the past 6 months that caused
                missed training/competition for ≥1 day?
              </Text>
              <View className="flex-row space-x-4">
                {(
                  [
                    { label: "Yes", value: true },
                    { label: "No", value: false },
                  ] as BooleanOption[]
                ).map((option) => (
                  <TouchableOpacity
                    key={option.label}
                    onPress={() => setIsInjuryInLast6Months(option.value)}
                    className={`p-3 rounded-full flex-1 ${isInjuryInLast6Months === option.value ? "bg-secondary" : "bg-[#0d0c1b]"}`}
                  >
                    <Text
                      className={`text-center font-hostGrotesk ${isInjuryInLast6Months === option.value ? "text-primary" : "text-white"}`}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {isInjuryInLast6Months && (
              <View>
                <Text className="text-lg font-hostGrotesk text-white mb-2">
                  Which body region was involved?
                </Text>
                <TextInput
                  value={injuryRegion}
                  onChangeText={setInjuryRegion}
                  className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                  placeholder="Specify injury region"
                  placeholderTextColor="#ccc"
                />
              </View>
            )}
          </View>
        );

      case 3: // Lifestyle
        return (
          <View className="space-y-4">
            <Text className="text-3xl font-hostGrotesk text-secondary mb-4">
              Lifestyle & Psychosocial Factors
            </Text>

            {(
              [
                {
                  label: "Do you sleep 7–8 hours per night?",
                  state: isSleepingWell,
                  setter: setIsSleepingWell,
                },
                {
                  label: "Do you follow a balanced diet?",
                  state: balancedDiet,
                  setter: setBalancedDiet,
                },
                {
                  label: "Do you take any ergogenic supplements?",
                  state: useSupplements,
                  setter: setUseSupplements,
                },
                {
                  label:
                    "Do you feel pressure to perform from your coach or family?",
                  state: pressureFromFamilyOrCoach,
                  setter: setPressureFromFamilyOrCoach,
                },
              ] as LifestyleQuestion[]
            ).map((item, index) => (
              <View key={index}>
                <Text className="text-lg font-hostGrotesk text-white mb-2">
                  {item.label}
                </Text>
                <View className="flex-row space-x-4">
                  {(
                    [
                      { label: "Yes", value: true },
                      { label: "No", value: false },
                    ] as BooleanOption[]
                  ).map((option) => (
                    <TouchableOpacity
                      key={option.label}
                      onPress={() => item.setter(option.value)}
                      className={`p-3 rounded-full flex-1 ${item.state === option.value ? "bg-secondary" : "bg-[#0d0c1b]"}`}
                    >
                      <Text
                        className={`text-center font-hostGrotesk ${item.state === option.value ? "text-primary" : "text-white"}`}
                      >
                        {option.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}

            {useSupplements && (
              <View>
                <Text className="text-lg font-hostGrotesk text-white mb-2">
                  Please specify supplements
                </Text>
                <TextInput
                  value={supplementDetails}
                  onChangeText={setSupplementDetails}
                  className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                  placeholder="Specify supplement details"
                  placeholderTextColor="#ccc"
                />
              </View>
            )}

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Stress Level (1 = no stress to 5 = high stress)
              </Text>
              <TextInput
                value={stressLevel}
                onChangeText={setStressLevel}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="Enter stress level (1-5)"
                placeholderTextColor="#ccc"
                keyboardType="numeric"
              />
            </View>
          </View>
        );

      case 4: // Environment
        return (
          <View className="space-y-4">
            <Text className="text-3xl font-hostGrotesk text-secondary mb-4">
              Environment & Equipment
            </Text>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Training facilities adequacy (1=not adequate to 5=very adequate)
              </Text>
              <TextInput
                value={facilities}
                onChangeText={setFacilities}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="Rate facilities (1-5)"
                placeholderTextColor="#ccc"
                keyboardType="numeric"
              />
            </View>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Training Surface
              </Text>
              <View className="space-y-2">
                {(["Grass", "Track", "Road", "Other"] as const).map(
                  (option) => (
                    <TouchableOpacity
                      key={option}
                      onPress={() => setSurface(option)}
                      className={`p-3 rounded-full ${surface === option ? "bg-secondary" : "bg-[#0d0c1b]"}`}
                    >
                      <Text
                        className={`text-center font-hostGrotesk ${surface === option ? "text-primary" : "text-white"}`}
                      >
                        {option}
                      </Text>
                    </TouchableOpacity>
                  )
                )}
              </View>
            </View>

            {surface === "Other" && (
              <View>
                <Text className="text-lg font-hostGrotesk text-white mb-2">
                  Specify other surface
                </Text>
                <TextInput
                  value={otherSurface}
                  onChangeText={setOtherSurface}
                  className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                  placeholder="Specify surface type"
                  placeholderTextColor="#ccc"
                />
              </View>
            )}

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Footwear Appropriateness (1=Inappropriate to 5=Appropriate)
              </Text>
              <TextInput
                value={footwearAppropriateness}
                onChangeText={setFootwearAppropriateness}
                className="bg-[#0d0c1b] p-4 rounded-full w-full text-white"
                placeholder="Rate footwear (1-5)"
                placeholderTextColor="#ccc"
                keyboardType="numeric"
              />
            </View>

            <View>
              <Text className="text-lg font-hostGrotesk text-white mb-2">
                Are your warm-up, stretching and cool down supervised?
              </Text>
              <View className="flex-row space-x-4">
                {(
                  [
                    { label: "Yes", value: true },
                    { label: "No", value: false },
                  ] as BooleanOption[]
                ).map((option) => (
                  <TouchableOpacity
                    key={option.label}
                    onPress={() => setWarmupCooldownSupervised(option.value)}
                    className={`p-3 rounded-full flex-1 ${warmupCooldownSupervised === option.value ? "bg-secondary" : "bg-[#0d0c1b]"}`}
                  >
                    <Text
                      className={`text-center font-hostGrotesk ${warmupCooldownSupervised === option.value ? "text-primary" : "text-white"}`}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <ImageBackground
      source={require("../assets/images/setup.png")}
      className="flex-1 bg-primary"
      resizeMode="cover"
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="p-6 flex-1">
            <View className="w-fit h-fit mt-12">
              <Image
                source={require("../assets/images/logo.png")}
                className="w-12 h-12 opacity-35"
                resizeMode="contain"
              />
            </View>

            <View className="flex-1 mt-8">
              <Text className="text-4xl font-hostGrotesk text-secondary tracking-widest leading-tight mb-2">
                Complete Your Profile
              </Text>

              {/* Progress indicator */}
              <View className="flex-row justify-between mb-6">
                {sections.map((section, index) => (
                  <View key={index} className="items-center flex-1">
                    <View
                      className={`w-8 h-8 rounded-full ${index <= currentSection ? "bg-secondary" : "bg-gray-600"} items-center justify-center`}
                    >
                      <Text
                        className={`font-hostGrotesk ${index <= currentSection ? "text-primary" : "text-white"}`}
                      >
                        {index + 1}
                      </Text>
                    </View>
                    <Text
                      className={`text-xs font-hostGrotesk mt-1 ${index <= currentSection ? "text-secondary" : "text-gray-400"}`}
                    >
                      {section}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Form Content */}
              <View className="flex-1 mt-4">{renderSection()}</View>

              {/* Error Message */}
              {error ? (
                <Text className="text-red-500 text-center font-hostGrotesk mb-4">
                  {error}
                </Text>
              ) : null}

              {/* Navigation Buttons */}
              <View className="flex-row justify-between mt-6">
                {currentSection > 0 && (
                  <TouchableOpacity
                    onPress={handlePrevious}
                    className="bg-gray-600 p-4 rounded-full flex-1 mr-2"
                  >
                    <Text className="text-white text-lg text-center font-hostGrotesk">
                      Previous
                    </Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  onPress={handleNext}
                  disabled={loading}
                  className={`bg-secondary p-4 rounded-full flex-1 ${currentSection > 0 ? "ml-2" : ""} ${loading ? "opacity-50" : ""}`}
                >
                  <Text className="text-primary text-lg text-center font-hostGrotesk">
                    {loading
                      ? "Loading..."
                      : currentSection === sections.length - 1
                        ? "Complete Registration"
                        : "Next"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}
