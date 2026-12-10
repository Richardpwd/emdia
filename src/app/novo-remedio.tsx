import { useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, Clock, Pill, Plus } from 'lucide-react-native';

const cores = {
  verde: '#1F7F76',
  verdeClaro: '#E8F3F1',
  texto: '#17333A',
  textoSecundario: '#6B7B80',
  fundo: '#F9FBFB',
  branco: '#FFFFFF',
  borda: '#E3EAEB',
};

type Remedio = {
  id: string;
  nome: string;
  dose: string;
  horario: string;
  tomado: boolean;
};

const dadosIniciais: Remedio[] = [
  { id: '1', nome: 'Vitamina D', dose: '1.000 UI · 1 cápsula', horario: '08:00', tomado: true },
  { id: '2', nome: 'Losartana', dose: '50 mg · 1 comprimido', horario: '14:00', tomado: false },
  { id: '3', nome: 'Metformina', dose: '500 mg · 1 comprimido', horario: '20:00', tomado: false },
];

type MedicineItemProps = {
  remedio: Remedio;
  onTomar: (id: string) => void;
};

function MedicineItem({ remedio, onTomar }: MedicineItemProps) {
  const { id, nome, dose, horario, tomado } = remedio;
return (
    <View style={[styles.cartao, tomado && styles.cartaoTomado]}>
      <View style={styles.linha}>
        <View style={[styles.icone, tomado && styles.iconeTomado]}>
          <Pill size={22} color={cores.verde} strokeWidth={1.5} />
        </View>

        <View style={styles.info}>
          <Text style={styles.nome}>{nome}</Text>
          <Text style={styles.detalhe}>{dose}</Text>
          <View style={styles.horario}>
            <Clock size={16} color={cores.textoSecundario} strokeWidth={1.5} />
            <Text style={styles.detalhe}>{horario}</Text>
          </View>
        </View>

        <View style={[styles.etiqueta, tomado && styles.etiquetaTomado]}>
          <Text style={[styles.etiquetaTexto, tomado && styles.etiquetaTextoTomado]}>
            {tomado ? 'Tomado' : 'Pendente'}
          </Text>
        </View>
      </View>

      {!tomado && (
        <Pressable
          style={({ pressed }) => [styles.botaoTomar, pressed && styles.pressionado]}
          onPress={() => onTomar(id)}
          accessibilityRole="button"
          accessibilityLabel={`Marcar ${nome} das ${horario} como tomado`}
        >
          <Check size={18} color={cores.verde} />
          <Text style={styles.botaoTomarTexto}>Marcar como tomado</Text>
        </Pressable>
      )}
    </View>
  );
}

export default function RemediosScreen() {
  const [remedios, setRemedios] = useState<Remedio[]>(dadosIniciais);

  const ordenados = [...remedios].sort((a, b) => a.horario.localeCompare(b.horario));
  const totalTomados = remedios.filter((r) => r.tomado).length;

  function marcarComoTomado(id: string) {
    setRemedios((atuais) =>
      atuais.map((r) => (r.id === id ? { ...r, tomado: true } : r))
    );
  }

  function adicionarRemedio() {
    Alert.alert('Em breve', 'A tela de cadastro ainda será criada.');
  }

  return (
    <SafeAreaView style={styles.tela} edges={['top']}>
      <FlatList
        data={ordenados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MedicineItem remedio={item} onTomar={marcarComoTomado} />
        )}
        contentContainerStyle={styles.conteudo}
        ListHeaderComponent={
          <View style={styles.cabecalho}>
            <Text style={styles.titulo}>Remédios</Text>
            <Text style={styles.resumo}>
              Hoje · {totalTomados} de {remedios.length} tomados
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum remédio cadastrado.</Text>
        }
        ListFooterComponent={
          <View style={styles.rodape}>
            <Pressable
              style={({ pressed }) => [styles.botaoAdicionar, pressed && styles.pressionado]}
              onPress={adicionarRemedio}
              accessibilityRole="button"
              accessibilityLabel="Adicionar remédio"
            >
              <Plus size={20} color={cores.verde} />
              <Text style={styles.botaoTomarTexto}>Adicionar remédio</Text>
            </Pressable>

            <Text style={styles.aviso}>
              Dados fictícios. O EmDia não recomenda remédios ou doses; apenas registra o
              que você informa.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { padding: 20, gap: 12 },
  cabecalho: { marginBottom: 8 },
  titulo: { fontSize: 28, fontWeight: '700', color: cores.texto },
  resumo: { fontSize: 15, color: cores.textoSecundario, marginTop: 4 },
  cartao: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: cores.borda,
    padding: 16,
    gap: 12,
  },
  cartaoTomado: { backgroundColor: cores.verdeClaro, borderColor: cores.verdeClaro },
  linha: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  icone: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: cores.verdeClaro,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconeTomado: { backgroundColor: cores.branco },
  info: { flex: 1, gap: 4 },
  nome: { fontSize: 17, fontWeight: '600', color: cores.texto },
  detalhe: { fontSize: 14, color: cores.textoSecundario },
  horario: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  etiqueta: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  etiquetaTomado: { backgroundColor: cores.verde, borderColor: cores.verde },
  etiquetaTexto: { fontSize: 12, fontWeight: '600', color: cores.textoSecundario },
  etiquetaTextoTomado: { color: cores.branco },
  botaoTomar: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: cores.verde,
  },
  botaoTomarTexto: { fontSize: 15, fontWeight: '600', color: cores.verde },
  botaoAdicionar: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 14,
    backgroundColor: cores.verdeClaro,
  },
  pressionado: { opacity: 0.7 },
  rodape: { marginTop: 8, gap: 16 },
  aviso: { fontSize: 12, textAlign: 'center', color: cores.textoSecundario },
  vazio: { textAlign: 'center', color: cores.textoSecundario, paddingVertical: 24 },
});