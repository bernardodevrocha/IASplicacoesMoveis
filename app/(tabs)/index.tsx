import React, { useMemo, useState } from "react";
import {
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

type Filtro = "todas" | "pendentes" | "concluidas";
type LoginResult = { ok: true } | { ok: false; message: string };

const APP_NAME = "TaskApp";
const COLORS = {
  bg: "#f8f9fa",
  card: "#ffffff",
  text: "#1a1a1a",
  muted: "#666666",
  border: "#dddddd",
  primary: "#007AFF", 
  primaryDark: "#0b5bd3",
};

export default function LoginPage() {
  const [email, setEmail] = useState<string>("");
  const [senha, setSenha] = useState<string>("");

  const isValidEmail = useMemo(() => {
    const v = email.trim();
    return v.length > 3 && v.includes("@") && v.includes(".");
  }, [email]);

  const handleEntrar = (): void => {
    const result: LoginResult = validarLogin(email, senha);
    if (!result.ok) {
      Alert.alert("Erro", result.message);
      return;
    }

    Alert.alert("Sucesso", "Login simulado ✅");
  };

  const handleEsqueceuSenha = (): void => {
    Alert.alert("Recuperação", "Fluxo de recuperação (placeholder).");
  };

  const handleCadastro = (): void => {
    Alert.alert("Cadastro", "Tela de cadastro (placeholder).");
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.conteudo}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image 
              source={require("../../assets/logo.png")} 
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          {/* Textos de boas-vindas */}
          <Text style={styles.titulo}>Bem-vindo ao {APP_NAME}</Text>
          <Text style={styles.subtitulo}>Faça login para continuar</Text>

          {/* Campo de e-mail */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>E-mail</Text>
            <View style={styles.inputRow}>
              <Text style={styles.inputIcon}>📧</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                style={styles.input}
                placeholder="seuemail@exemplo.com"
                placeholderTextColor="#999"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
            {!isValidEmail && email.length > 0 ? (
              <Text style={styles.hint}>Digite um e-mail válido.</Text>
            ) : null}
          </View>

          {/* Campo de senha */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Senha</Text>
            <View style={styles.inputRow}>
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                value={senha}
                onChangeText={setSenha}
                style={styles.input}
                placeholder="Digite sua senha"
                placeholderTextColor="#999"
                secureTextEntry
              />
            </View>
          </View>

          {/* Link "Esqueceu a senha?" */}
          <TouchableOpacity style={styles.esqueceuSenha} onPress={handleEsqueceuSenha}>
            <Text style={styles.esqueceuSenhaTexto}>Esqueceu a senha?</Text>
          </TouchableOpacity>

          {/* Botão Entrar */}
          <TouchableOpacity
            style={[styles.botaoLogin, (!isValidEmail || senha.length < 1) && styles.botaoLoginDisabled]}
            onPress={handleEntrar}
            disabled={!isValidEmail || senha.length < 1}
            activeOpacity={0.8}
          >
            <Text style={styles.botaoLoginTexto}>Entrar</Text>
          </TouchableOpacity>

          {/* Separador "ou" (extra opcional do material) */}
          <View style={styles.separatorRow}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>ou</Text>
            <View style={styles.separatorLine} />
          </View>

          {/* Login social (extra opcional do material) */}
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialBtn} onPress={() => Alert.alert("Google", "Placeholder")}>
              <Text style={styles.socialText}>G Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn} onPress={() => Alert.alert("Apple", "Placeholder")}>
              <Text style={styles.socialText}> Apple</Text>
            </TouchableOpacity>
          </View>

          {/* Link Cadastre-se */}
          <View style={styles.cadastroContainer}>
            <Text style={styles.cadastroTexto}>Não tem uma conta? </Text>
            <TouchableOpacity onPress={handleCadastro}>
              <Text style={styles.cadastroLink}>Cadastre-se</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

function validarLogin(email: string, senha: string): LoginResult {
  const e = email.trim();
  if (!e) return { ok: false, message: "Informe o e-mail." };
  if (!e.includes("@") || !e.includes(".")) return { ok: false, message: "E-mail inválido." };
  if (!senha.trim()) return { ok: false, message: "Informe a senha." };
  return { ok: true };
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  conteudo: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 32,
  },

  logoContainer: { alignItems: "center", marginBottom: 24 },
  logoImage: {
    width: 92,
    height: 92,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.text,
    textAlign: "center",
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    color: COLORS.muted,
    textAlign: "center",
    marginBottom: 28,
  },

  inputContainer: { marginBottom: 16 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  inputIcon: { fontSize: 16, marginRight: 8 },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: "#333",
  },
  hint: { marginTop: 6, color: "#d32f2f", fontSize: 12 },

  esqueceuSenha: { alignSelf: "flex-end", marginBottom: 18, marginTop: 4 },
  esqueceuSenhaTexto: { color: COLORS.primary, fontSize: 14 },

  botaoLogin: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 18,
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  botaoLoginDisabled: {
    backgroundColor: "#b7c9ff",
    shadowOpacity: 0,
    elevation: 0,
  },
  botaoLoginTexto: { color: "#fff", fontSize: 18, fontWeight: "bold" },

  separatorRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  separatorLine: { flex: 1, height: 1, backgroundColor: "#e2e2e2" },
  separatorText: { marginHorizontal: 10, color: COLORS.muted, fontSize: 14 },

  socialRow: { flexDirection: "row", gap: 10, marginBottom: 18 },
  socialBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
    alignItems: "center",
  },
  socialText: { color: COLORS.text, fontWeight: "700" },

  cadastroContainer: { flexDirection: "row", justifyContent: "center" },
  cadastroTexto: { color: COLORS.muted, fontSize: 14 },
  cadastroLink: { color: COLORS.primary, fontSize: 14, fontWeight: "bold" },
});